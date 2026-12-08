import React from 'react';
import { StudentRegistrationSnapshot } from '@/types';
import { formatDateId, formatRupiah, getSessionTime } from '@/lib/utils';
import { BlurredDashboard } from './BlurredDashboard';
import { StudentSessionProgress } from './StudentSessionProgress';
import { StudentCoachPanel } from './StudentCoachPanel';
import { StudentAttendanceHistoryCard } from './StudentAttendanceHistoryCard';
import { StudentPersonalDataCard } from './StudentPersonalDataCard';

interface StudentContentViewProps {
  snapshot: StudentRegistrationSnapshot;
  email: string;
}

export const StudentContentView: React.FC<StudentContentViewProps> = ({ snapshot, email }) => {
  const isApproved = snapshot.status === 'APPROVED';
  const activeSessions = snapshot.activeSessions ?? 0;
  const timeStr = snapshot.timeRange || getSessionTime(snapshot.firstMeetSession, snapshot.startTime, snapshot.endTime);
  const dateStr = snapshot.firstMeetDate || '';
  const formattedDate = dateStr ? formatDateId(dateStr) : '';

  const hasPackage = Boolean(snapshot.packageType);
  const hasPrice = typeof snapshot.packagePrice === 'number' && snapshot.packagePrice > 0;
  const hasSession = Boolean(snapshot.firstMeetSession || dateStr);
  const hasLocation = Boolean(snapshot.locationLabel);

  return (
    <div className="space-y-5 flex-1">
      {snapshot.status === 'REJECTED' ? (
        <BlurredDashboard message="Dasbor latihan aktif setelah pendaftaran ulang disetujui oleh admin" />
      ) : (
        <>
          {/* Kartu 1: Program Kursus */}
          <section className="rounded-2xl border border-gray-200/90 bg-white p-6 sm:p-7 shadow-xs dark:bg-slate-900 dark:border-slate-800 space-y-5">
        <h2 className="font-heading text-lg font-bold text-[#1D3557] dark:text-slate-100">
          Program Kursus
        </h2>

        {/* Ringkasan Sesi */}
        <StudentSessionProgress
          activeSessions={activeSessions}
          totalSessions={snapshot.packageSessionCount ?? 4}
          status={snapshot.status}
        />

        {/* Rincian Label-Nilai */}
        {(hasPackage || hasPrice || hasSession || hasLocation) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
            {hasPackage && (
              <div>
                <span className="block text-[11px] font-medium text-slate-400">Paket Kursus</span>
                <span className="font-semibold text-[#1D3557] dark:text-slate-200 text-sm mt-0.5 block">
                  Paket {snapshot.packageType}
                </span>
              </div>
            )}
            {hasPrice && (
              <div>
                <span className="block text-[11px] font-medium text-slate-400">Biaya Kursus</span>
                <span className="font-semibold text-[#1D3557] dark:text-slate-200 text-sm mt-0.5 block tabular-nums">
                  {formatRupiah(snapshot.packagePrice)}
                </span>
              </div>
            )}
            {hasSession && !snapshot.flexibleSchedules?.length && (
              <div>
                <span className="block text-[11px] font-medium text-slate-400">
                  Jadwal &amp; Hari Latihan
                </span>
                {formattedDate && (
                  <span className="font-semibold text-[#1D3557] dark:text-slate-200 mt-0.5 block">
                    {formattedDate}
                  </span>
                )}
                {snapshot.firstMeetSession && (
                  <span className="font-medium text-slate-600 dark:text-slate-300 mt-0.5 block">
                    {snapshot.firstMeetSession} {timeStr ? `(${timeStr} WIB)` : ''}
                  </span>
                )}
              </div>
            )}
            {hasLocation && (
              <div>
                <span className="block text-[11px] font-medium text-slate-400">Kolam Latihan</span>
                <span className="font-semibold text-[#1D3557] dark:text-slate-200 mt-0.5 block truncate">
                  {snapshot.locationLabel}
                </span>
              </div>
            )}
            {Boolean(snapshot.flexibleSchedules?.length) && (
              <div className="sm:col-span-2 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 p-3.5 border border-sky-200/70 dark:border-sky-800/60 space-y-2">
                <span className="text-[11px] font-semibold text-[#0077B6] dark:text-[#00B4D8] uppercase tracking-wider block">
                  Jadwal Kelas Atlit ({snapshot.flexibleSchedules!.length} Pertemuan)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {snapshot.flexibleSchedules!.map((slot, idx) => (
                    <div
                      key={`${slot.date}-${slot.sessionName}-${idx}`}
                      className="rounded-lg bg-white dark:bg-slate-800 px-3 py-2 border border-sky-100 dark:border-slate-700 text-xs"
                    >
                      <span className="font-bold text-[#0077B6] dark:text-[#00B4D8]">
                        Pertemuan {idx + 1}:
                      </span>{' '}
                      <span className="font-semibold text-[#1D3557] dark:text-slate-200">
                        {new Date(slot.date).toLocaleDateString('id-ID', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>{' '}
                      • {slot.sessionName}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Panel Buka/Tutup Profil Pelatih */}
        <StudentCoachPanel snapshot={snapshot} />
      </section>

      {/* Kartu 2: Riwayat Latihan */}
      <StudentAttendanceHistoryCard isApproved={isApproved} />
        </>
      )}

      {/* Kartu 3: Data Diri */}
      <StudentPersonalDataCard snapshot={snapshot} email={email} />
    </div>
  );
};
