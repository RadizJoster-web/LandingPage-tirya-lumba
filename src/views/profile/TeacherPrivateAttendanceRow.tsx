import React from 'react';
import { Building2, Camera, CheckCircle2, Loader2 } from 'lucide-react';
import { mediaUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export interface PrivateStudentItem {
  registrationId: string;
  studentUserId: string;
  studentName: string;
  phone: string;
  customLocationName: string;
  dayOfWeek: string;
  sessionName: string;
  activeSessions: number;
  todayAttended: boolean;
  todayProofUrl: string | null;
}

interface TeacherPrivateAttendanceRowProps {
  item: PrivateStudentItem;
  uploadedUrl?: string;
  isUploading: boolean;
  isSubmitting: boolean;
  onUpload: (file?: File | null) => void;
  onSubmit: () => void;
}

export const TeacherPrivateAttendanceRow: React.FC<TeacherPrivateAttendanceRowProps> = ({
  item,
  uploadedUrl,
  isUploading,
  isSubmitting,
  onUpload,
  onSubmit,
}) => (
  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-800/40">
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div>
        <h3 className="text-sm font-bold text-[#1D3557] dark:text-slate-100">{item.studentName}</h3>
        <p className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
          <Building2 className="w-3.5 h-3.5 text-[#0077B6] shrink-0" />
          <span>{item.customLocationName}</span>
        </p>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Jadwal: {item.dayOfWeek} · {item.sessionName} · Sisa {item.activeSessions} sesi
        </p>
      </div>
      {item.todayAttended && (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
          <CheckCircle2 className="w-3.5 h-3.5" /> Hadir Hari Ini
        </span>
      )}
    </div>

    {!item.todayAttended && (
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
          {isUploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Camera className="w-3.5 h-3.5 text-[#0077B6]" />}
          <span>{uploadedUrl ? 'Ganti Foto Bukti' : 'Unggah Foto Apartemen'}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            disabled={isUploading}
            onChange={(e) => onUpload(e.target.files?.[0])}
          />
        </label>
        {uploadedUrl && (
          <a href={mediaUrl(uploadedUrl) ?? undefined} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-[#0077B6] underline">
            Lihat Foto
          </a>
        )}
        <Button variant="primary" size="sm" disabled={!uploadedUrl || isSubmitting} onClick={onSubmit}>
          {isSubmitting ? 'Menyimpan…' : 'Konfirmasi Hadir'}
        </Button>
      </div>
    )}
  </div>
);
