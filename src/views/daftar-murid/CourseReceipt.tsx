import React from 'react';
import { FlexibleScheduleSlot } from '@/types';
import { formatDateId, formatRupiah } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Receipt } from 'lucide-react';

interface CourseReceiptProps {
  name: string;
  locationName: string;
  packageType: string;
  instructorName: string;
  firstMeetDate: string;
  sessionName: string;
  sessionTimeLabel?: string;
  flexibleSchedules?: FlexibleScheduleSlot[];
  packagePrice: number;
  registrationFee: number;
  isRenewal: boolean;
}

export const CourseReceipt: React.FC<CourseReceiptProps> = ({
  name, locationName, packageType, instructorName,
  firstMeetDate, sessionName, sessionTimeLabel, flexibleSchedules,
  packagePrice, registrationFee, isRenewal,
}) => {
  const totalPayment = (packagePrice || 0) + (registrationFee || 0);
  const hasFlexible = Boolean(flexibleSchedules && flexibleSchedules.length > 0);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md shadow-blue-950/5 p-6 space-y-4 dark:bg-slate-900 dark:border-slate-800">
      <div className="flex items-center justify-between pb-3.5 border-b border-dashed border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#E0FBFC] text-[#0077B6] flex items-center justify-center">
            <Receipt className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-sm text-[#1D3557] dark:text-slate-100">
              Rincian Nota Pendaftaran
            </h3>
            <span className="text-[11px] text-slate-400">Invoice Digital Resmi</span>
          </div>
        </div>
        <Badge variant="azure" size="sm">
          {packageType || 'Paket Kursus'}
        </Badge>
      </div>

      <div className="space-y-2 text-xs sm:text-sm">
        <div className="flex justify-between gap-4">
          <span className="text-slate-500">Nama Murid</span>
          <span className="font-semibold text-[#1D3557] text-right dark:text-slate-200">{name || '–'}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-slate-500">Kolam Renang</span>
          <span className="font-semibold text-[#1D3557] text-right dark:text-slate-200">{locationName || '–'}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-slate-500">Pelatih Renang</span>
          <span className="font-semibold text-[#1D3557] text-right dark:text-slate-200">{instructorName || '–'}</span>
        </div>
        {hasFlexible ? (
          <div className="pt-1 space-y-1">
            <span className="text-slate-500 block">Jadwal Pertemuan Fleksibel ({flexibleSchedules!.length} Sesi)</span>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5 space-y-1 text-xs">
              {flexibleSchedules!.map((s, i) => (
                <div key={`${s.date}-${s.sessionName}-${i}`} className="flex justify-between gap-2">
                  <span className="text-slate-500">Pertemuan {i + 1}</span>
                  <span className="font-semibold text-[#1D3557] dark:text-slate-200">
                    {formatDateId(s.date)} • {s.sessionName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Pertemuan Pertama</span>
            <span className="font-semibold text-[#1D3557] text-right dark:text-slate-200">
              {firstMeetDate ? formatDateId(firstMeetDate) : '–'}
              {sessionName ? ` • ${sessionName}${sessionTimeLabel ? ` (${sessionTimeLabel})` : ''}` : ''}
            </span>
          </div>
        )}
      </div>

      <div className="border-t border-dashed border-slate-200 dark:border-slate-800 pt-3 space-y-1.5 text-xs sm:text-sm">
        <div className="flex justify-between text-slate-500">
          <span>Biaya Iuran Kursus</span>
          <span className="font-medium tabular-nums">{formatRupiah(packagePrice)}</span>
        </div>
        <div className="flex justify-between text-slate-500">
          <span>Biaya Pendaftaran {isRenewal ? '(Daftar Ulang)' : '(Murid Baru)'}</span>
          <span className={`font-medium tabular-nums ${isRenewal ? 'text-emerald-600 font-semibold' : ''}`}>
            {isRenewal || registrationFee === 0 ? 'Gratis (Rp 0)' : formatRupiah(registrationFee)}
          </span>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <span className="font-heading font-bold text-sm text-[#1D3557] dark:text-slate-100">
          Total Pembayaran
        </span>
        <span className="font-heading font-extrabold text-xl text-[#0077B6] tabular-nums">
          {formatRupiah(totalPayment)}
        </span>
      </div>
    </div>
  );
};
