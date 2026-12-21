import { FaceLandmarker, FilesetResolver, NormalizedLandmark } from '@mediapipe/tasks-vision';

export interface ArFacePose {
  bridgeX: number;
  bridgeY: number;
  frameWidthPx: number;
  rollDeg: number;
  yawDeg: number;
  pitchDeg: number;
  leftTempleEndSvg: { x: number; y: number };
  rightTempleEndSvg: { x: number; y: number };
  leftTempleOpacity: number;
  rightTempleOpacity: number;
  estimatedPdMm: number;
}

let landmarkerPromise: Promise<FaceLandmarker> | null = null;
let currentRunningMode: 'VIDEO' | 'IMAGE' = 'VIDEO';

export async function getFaceLandmarker(mode: 'VIDEO' | 'IMAGE'): Promise<FaceLandmarker> {
  if (!landmarkerPromise) {
    landmarkerPromise = (async () => {
      const vision = await FilesetResolver.forVisionTasks('/mediapipe/wasm');
      try {
        currentRunningMode = mode;
        return await FaceLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: '/mediapipe/face_landmarker.task',
            delegate: 'GPU',
          },
          runningMode: mode,
          numFaces: 1,
          minFaceDetectionConfidence: 0.45,
          minFacePresenceConfidence: 0.45,
          minTrackingConfidence: 0.45,
          outputFacialTransformationMatrixes: false,
        });
      } catch {
        currentRunningMode = mode;
        return await FaceLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: '/mediapipe/face_landmarker.task',
            delegate: 'CPU',
          },
          runningMode: mode,
          numFaces: 1,
          minFaceDetectionConfidence: 0.45,
          minFacePresenceConfidence: 0.45,
          minTrackingConfidence: 0.45,
          outputFacialTransformationMatrixes: false,
        });
      }
    })();
  }

  const instance = await landmarkerPromise;
  if (currentRunningMode !== mode) {
    await instance.setOptions({ runningMode: mode });
    currentRunningMode = mode;
  }
  return instance;
}

function mapLandmarkToScreen(
  lm: NormalizedLandmark,
  srcW: number,
  srcH: number,
  viewW: number,
  viewH: number,
  objectAlign: 'center' | 'top',
  mirrored: boolean
): { x: number; y: number } {
  const scale = Math.max(viewW / srcW, viewH / srcH);
  const drawW = srcW * scale;
  const drawH = srcH * scale;
  const offsetX = (viewW - drawW) / 2;
  const offsetY = objectAlign === 'top' ? 0 : (viewH - drawH) / 2;

  const nx = mirrored ? 1 - lm.x : lm.x;
  return {
    x: offsetX + nx * drawW,
    y: offsetY + lm.y * drawH,
  };
}

export function computeArPoseFromLandmarks(
  landmarks: NormalizedLandmark[],
  srcW: number,
  srcH: number,
  viewW: number,
  viewH: number,
  objectAlign: 'center' | 'top',
  mirrored: boolean
): ArFacePose | null {
  if (!landmarks || landmarks.length < 468 || srcW <= 0 || srcH <= 0 || viewW <= 0 || viewH <= 0) {
    return null;
  }

  const mapPt = (idx: number) =>
    mapLandmarkToScreen(landmarks[idx], srcW, srcH, viewW, viewH, objectAlign, mirrored);

  // Subject's right eye outer = 33, left eye outer = 263
  // Subject's right inner = 133, left inner = 362
  // Subject's right temple = 127, left temple = 356
  // Subject's right ear tragus/cheekbone = 234, left ear = 454
  const pEyeOuterA = mirrored ? mapPt(263) : mapPt(33);
  const pEyeOuterB = mirrored ? mapPt(33) : mapPt(263);

  const pInnerA = mirrored ? mapPt(362) : mapPt(133);
  const pInnerB = mirrored ? mapPt(133) : mapPt(362);

  const pTempleA = mirrored ? mapPt(356) : mapPt(127);
  const pTempleB = mirrored ? mapPt(127) : mapPt(356);

  const pEarA = mirrored ? mapPt(454) : mapPt(234);
  const pEarB = mirrored ? mapPt(234) : mapPt(454);

  const pBridgeTop = mapPt(168);
  const pNoseMid = mapPt(6);
  const pForehead = mapPt(10);
  const pChin = mapPt(152);

  // Face local axes in 2D screen space
  const dx = pEyeOuterB.x - pEyeOuterA.x;
  const dy = pEyeOuterB.y - pEyeOuterA.y;
  const rollRad = Math.atan2(dy, dx);
  const rollDeg = (rollRad * 180) / Math.PI;

  const eyeOuterDist = Math.hypot(dx, dy);
  const templeDist = Math.hypot(pTempleB.x - pTempleA.x, pTempleB.y - pTempleA.y);

  // Inner eye midpoint blended with nasal bridge landmark 168 & 6
  const innerMidX = (pInnerA.x + pInnerB.x) * 0.5;
  const innerMidY = (pInnerA.y + pInnerB.y) * 0.5;
  const bridgeX = pBridgeTop.x * 0.5 + pNoseMid.x * 0.25 + innerMidX * 0.25;
  const bridgeY = pBridgeTop.y * 0.5 + pNoseMid.y * 0.25 + innerMidY * 0.25;

  // 3D Yaw & Pitch estimation from landmark z depths
  const lmTempleLeft = landmarks[mirrored ? 356 : 127];
  const lmTempleRight = landmarks[mirrored ? 127 : 356];
  const face3DSpan = Math.hypot(
    lmTempleRight.x - lmTempleLeft.x,
    lmTempleRight.y - lmTempleLeft.y
  ) || 0.25;

  const rawYaw = ((lmTempleRight.z - lmTempleLeft.z) / face3DSpan) * 52;
  const yawDeg = Math.max(-42, Math.min(42, rawYaw));

  const faceVertSpan = Math.hypot(
    landmarks[152].x - landmarks[10].x,
    landmarks[152].y - landmarks[10].y
  ) || 0.35;
  const rawPitch = ((landmarks[10].z - landmarks[152].z) / faceVertSpan) * 40;
  const pitchDeg = Math.max(-24, Math.min(24, rawPitch));

  // Compensate width foreshortening under yaw so frame stays true to skull width
  const yawCos = Math.max(0.65, Math.cos((yawDeg * Math.PI) / 180));
  const estimatedSkullWidth = Math.max(templeDist / yawCos, eyeOuterDist * 1.44 / yawCos);
  const frameWidthPx = estimatedSkullWidth * 1.02;

  // Convert screen vector into SVG viewBox (300 x 135) centered at bridge (150, 52)
  const svgContainerWidth = frameWidthPx * (300 / 236);
  const pxToSvg = 300 / Math.max(40, svgContainerWidth);

  const cosR = Math.cos(-rollRad);
  const sinR = Math.sin(-rollRad);

  const toLocalSvg = (pt: { x: number; y: number }, fallbackX: number, fallbackY: number) => {
    const vx = pt.x - bridgeX;
    const vy = pt.y - bridgeY;
    const lx = (vx * cosR - vy * sinR) * pxToSvg / yawCos;
    const ly = (vx * sinR + vy * cosR) * pxToSvg;
    return {
      x: Math.max(2, Math.min(298, 150 + lx || fallbackX)),
      y: Math.max(8, Math.min(125, 52 + ly || fallbackY)),
    };
  };

  // Blend temple (127/356) and ear (234/454) for natural temple tip recession
  const earTargetA = {
    x: pTempleA.x * 0.45 + pEarA.x * 0.55,
    y: pTempleA.y * 0.55 + pEarA.y * 0.45,
  };
  const earTargetB = {
    x: pTempleB.x * 0.45 + pEarB.x * 0.55,
    y: pTempleB.y * 0.55 + pEarB.y * 0.45,
  };

  const leftEarLocal = toLocalSvg(earTargetA, 22, 32);
  const rightEarLocal = toLocalSvg(earTargetB, 278, 32);

  // Subtle vertical offset from forehead/chin orientation check
  const chinDy = pChin.y - pForehead.y;
  void chinDy;

  // Estimate PD from inner/outer eye geometry
  const innerDist = Math.hypot(pInnerB.x - pInnerA.x, pInnerB.y - pInnerA.y);
  const pdRatio = innerDist > 0 ? eyeOuterDist / innerDist : 2.6;
  const estimatedPdMm = Math.round(Math.max(56, Math.min(72, 62 + (pdRatio - 2.6) * 6)));

  // Fade out far-side temple arm when head turns steeply
  const leftTempleOpacity = yawDeg < -14 ? Math.max(0.12, 1 - (-yawDeg - 14) / 22) : 0.92;
  const rightTempleOpacity = yawDeg > 14 ? Math.max(0.12, 1 - (yawDeg - 14) / 22) : 0.92;

  return {
    bridgeX,
    bridgeY,
    frameWidthPx,
    rollDeg,
    yawDeg,
    pitchDeg,
    leftTempleEndSvg: leftEarLocal,
    rightTempleEndSvg: rightEarLocal,
    leftTempleOpacity,
    rightTempleOpacity,
    estimatedPdMm,
  };
}

function lerpAngle(prev: number, next: number, alpha: number): number {
  let diff = ((next - prev + 180) % 360) - 180;
  if (diff < -180) diff += 360;
  return prev + diff * alpha;
}

export function smoothArPose(prev: ArFacePose | null, next: ArFacePose, alpha = 0.45): ArFacePose {
  if (!prev) return next;
  const lerp = (a: number, b: number) => a + (b - a) * alpha;
  return {
    bridgeX: lerp(prev.bridgeX, next.bridgeX),
    bridgeY: lerp(prev.bridgeY, next.bridgeY),
    frameWidthPx: lerp(prev.frameWidthPx, next.frameWidthPx),
    rollDeg: lerpAngle(prev.rollDeg, next.rollDeg, alpha),
    yawDeg: lerp(prev.yawDeg, next.yawDeg),
    pitchDeg: lerp(prev.pitchDeg, next.pitchDeg),
    leftTempleEndSvg: {
      x: lerp(prev.leftTempleEndSvg.x, next.leftTempleEndSvg.x),
      y: lerp(prev.leftTempleEndSvg.y, next.leftTempleEndSvg.y),
    },
    rightTempleEndSvg: {
      x: lerp(prev.rightTempleEndSvg.x, next.rightTempleEndSvg.x),
      y: lerp(prev.rightTempleEndSvg.y, next.rightTempleEndSvg.y),
    },
    leftTempleOpacity: lerp(prev.leftTempleOpacity, next.leftTempleOpacity),
    rightTempleOpacity: lerp(prev.rightTempleOpacity, next.rightTempleOpacity),
    estimatedPdMm: next.estimatedPdMm,
  };
}
