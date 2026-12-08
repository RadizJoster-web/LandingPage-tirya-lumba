import React from 'react';
import { StudentRegistrationSnapshot } from '@/types';
import { formatDateId, formatRupiah, getSessionTime } from '@/lib/utils';
import { BlurredDashboard } from './BlurredDashboard';
import { StudentSessionProgress } from './StudentSessionProgress';
import { StudentCoachPanel } from './StudentCoachPanel';
import { StudentAttendanceHistoryCard } from './StudentAttendanceHistoryCard';
import { StudentPersonalDataCard } from './StudentPersonalDataCard';
import { AtlitScheduleGrid } from './AtlitScheduleGrid';

interface StudentContentViewProps {
  snapshot: StudentRegistrationSnapshot;
  email: string;
}

export const StudentContentView: React.FC<StudentContentViewProps> = ({ snapshot, email }) => {
  const isApproved = snapshot.status === 'APPROVED';
  const activeSessions = snapshot.activeSessions ?? 0;
  const normPkg = (snapshot.packageType ?? '').trim().toLowerCase();
  const isAtlit = normPkg.includes('atlit') || normPkg.includes('prestasi') || Boolean(snapshot.flexibleSchedules?.length);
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

        {/* Ringkasan Sesi / Program Bulanan */}
        <StudentSessionProgress
          activeSessions={activeSessions}
          totalSessions={snapshot.packageSessionCount ?? 4}
          status={snapshot.status}
          isAtlit={isAtlit}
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
              <AtlitScheduleGrid
                locationId={snapshot.locationId}
                schedules={snapshot.flexibleSchedules!}
              />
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
