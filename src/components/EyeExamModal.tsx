import React, { useState } from 'react';
import { Calendar, CheckCircle2, MapPin, Trash2, X } from 'lucide-react';
import {
  EXAM_TIME_SLOTS,
  EyeExamBooking,
  SEESON_BRANCHES,
} from '../data/frames';

interface EyeExamModalProps {
  bookings: EyeExamBooking[];
  defaultName?: string;
  onClose: () => void;
  onCreateBooking: (booking: EyeExamBooking) => void;
  onCancelBooking: (id: string) => void;
}

function getDefaultTomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export const EyeExamModal: React.FC<EyeExamModalProps> = ({
  bookings,
  defaultName = '',
  onClose,
  onCreateBooking,
  onCancelBooking,
}) => {
  const [branchId, setBranchId] = useState<'hn' | 'hcm'>('hcm');
  const [date, setDate] = useState<string>(getDefaultTomorrow);
  const [timeSlot, setTimeSlot] = useState<string>(EXAM_TIME_SLOTS[2]);
  const [fullName, setFullName] = useState<string>(defaultName);
  const [phone, setPhone] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [latestBooking, setLatestBooking] = useState<EyeExamBooking | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    const branch = SEESON_BRANCHES.find((b) => b.id === branchId) || SEESON_BRANCHES[0];
    const code = `EX-${Math.floor(1000 + Math.random() * 8999)}`;
    const newBooking: EyeExamBooking = {
      id: `exam-${Date.now()}`,
      code,
      branchId: branch.id,
      branchName: branch.name,
      branchAddress: branch.address,
      date,
      timeSlot,
      fullName: fullName.trim(),
      phone: phone.trim(),
      note: note.trim() || undefined,
      createdAt: new Date().toLocaleDateString('vi-VN'),
    };
    onCreateBooking(newBooking);
    setLatestBooking(newBooking);
    setNote('');
  };

  return (
    <div className="absolute inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end justify-center">
      <div className="bg-white w-full max-h-[90%] rounded-t-[4px] border-t border-[#E5E4E0] flex flex-col overflow-hidden shadow-2xl">
        <div className="px-4 py-3.5 border-b border-[#E5E4E0] flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-display text-[14.5px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
              Đặt lịch khám mắt 16 bước
            </h2>
            <p className="text-[11px] text-[#6B6860]">
              Miễn phí tại SEESON Flagship Hà Nội &amp; TP.HCM
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng đặt lịch"
            className="w-8 h-8 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
          {latestBooking ? (
            <div className="bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-4 text-center space-y-2.5">
              <CheckCircle2 className="w-7 h-7 text-[#4A5240] mx-auto" />
              <p className="font-display text-[15px] font-semibold uppercase text-[#1A1A1A]">
                Đặt lịch thành công
              </p>
              <p className="font-mono-nums text-[13px] font-semibold text-[#4A5240]">
                Mã hẹn #{latestBooking.code}
              </p>
              <div className="text-left bg-white border border-[#E5E4E0] rounded-[2px] p-3 text-[11.5px] space-y-1">
                <p className="font-semibold text-[#1A1A1A]">{latestBooking.branchName}</p>
                <p className="text-[#6B6860]">{latestBooking.branchAddress}</p>
                <p className="font-mono-nums text-[#1A1A1A] pt-1">
                  {latestBooking.date} · {latestBooking.timeSlot}
                </p>
                <p className="text-[#6B6860]">
                  {latestBooking.fullName} · {latestBooking.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLatestBooking(null)}
                className="w-full py-2.5 rounded-[2px] bg-[#1A1A1A] text-white text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
              >
                Đặt thêm lịch khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A] mb-1.5">
                  1. Chọn chi nhánh
                </p>
                <div className="space-y-2">
                  {SEESON_BRANCHES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBranchId(b.id)}
                      className={`w-full p-3 rounded-[2px] border text-left flex items-start gap-2.5 cursor-pointer ${
                        branchId === b.id
                          ? 'border-[#1A1A1A] bg-[#F8F7F4]'
                          : 'border-[#E5E4E0] bg-white'
                      }`}
                    >
                      <MapPin className="w-4 h-4 text-[#1A1A1A] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[12px] font-semibold text-[#1A1A1A]">{b.name}</p>
                        <p className="text-[10.5px] text-[#6B6860]">{b.address}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A] mb-1.5">
                  2. Ngày &amp; khung giờ
                </p>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-9.5 px-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12px] font-mono-nums mb-2 focus:outline-none focus:border-[#1A1A1A]"
                />
                <div className="grid grid-cols-3 gap-1.5">
                  {EXAM_TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`py-2 rounded-[2px] border font-mono-nums text-[11px] font-semibold cursor-pointer ${
                        timeSlot === slot
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#1A1A1A] border-[#E5E4E0]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                  3. Thông tin liên hệ
                </p>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Họ và tên"
                  className="w-full h-9.5 px-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12px] focus:outline-none focus:border-[#1A1A1A]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Số điện thoại"
                  className="w-full h-9.5 px-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12px] focus:outline-none focus:border-[#1A1A1A]"
                />
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ghi chú (tùy chọn: mẫu kính muốn thử...)"
                  className="w-full h-9.5 px-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12px] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-[2px] bg-[#1A1A1A] text-white text-[11.5px] font-semibold uppercase tracking-wider cursor-pointer"
              >
                Xác nhận đặt lịch khám mắt
              </button>
            </form>
          )}

          {bookings.length > 0 && (
            <div className="pt-3 border-t border-[#E5E4E0] space-y-2">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#6B6860] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Lịch hẹn đã đặt ({bookings.length})
              </p>
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-2.5 flex items-start justify-between gap-2"
                >
                  <div className="min-w-0 text-[11px]">
                    <p className="font-mono-nums font-semibold text-[#4A5240]">
                      #{b.code} · {b.date} · {b.timeSlot}
                    </p>
                    <p className="font-semibold text-[#1A1A1A] truncate">{b.branchName}</p>
                    <p className="text-[#6B6860] truncate">
                      {b.fullName} · {b.phone}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCancelBooking(b.id)}
                    aria-label="Hủy lịch hẹn"
                    className="p-1 text-[#8C887F] hover:text-[#1A1A1A] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
