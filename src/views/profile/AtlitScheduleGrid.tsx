import React, { useEffect, useState } from 'react';
import { FlexibleScheduleSlot, SessionSlot } from '@/types';
import { request } from '@/lib/http';
import { dayNameFromDate, getSessionTime } from '@/lib/utils';

interface AtlitScheduleGridProps {
  locationId?: string;
  schedules: FlexibleScheduleSlot[];
}

export const AtlitScheduleGrid: React.FC<AtlitScheduleGridProps> = ({
  locationId,
  schedules,
}) => {
  const [poolSessions, setPoolSessions] = useState<SessionSlot[]>([]);

  useEffect(() => {
    if (!locationId) return;
    let active = true;
    const q = new URLSearchParams({ locationId });
    request<SessionSlot[]>(`/sessions?${q}`, { method: 'GET', revalidate: 0 })
      .then((res) => {
        if (active) setPoolSessions(res.data ?? []);
      })
      .catch(() => {
        if (active) setPoolSessions([]);
      });
    return () => {
      active = false;
    };
  }, [locationId]);

  const resolveTime = (slot: FlexibleScheduleSlot): string => {
    const day = dayNameFromDate(slot.date.slice(0, 10)).trim().toLowerCase();
    const sess = slot.sessionName.trim().toLowerCase();
    const matched = poolSessions.find(
      (s) =>
        s.dayOfWeek.trim().toLowerCase() === day &&
        s.sessionName.trim().toLowerCase() === sess,
    );
    if (matched) {
      return `${matched.startTime.replace(':', '.')} - ${matched.endTime.replace(':', '.')}`;
    }
    return getSessionTime(slot.sessionName);
  };

  return (
    <div className="sm:col-span-2 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 p-3.5 border border-sky-200/70 dark:border-sky-800/60 space-y-2">
      <span className="text-[11px] font-semibold text-[#0077B6] dark:text-[#00B4D8] uppercase tracking-wider block">
        Jadwal Kelas Atlit ({schedules.length} Pertemuan)
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {schedules.map((slot, idx) => {
          const timeLabel = resolveTime(slot);
          return (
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
              • {slot.sessionName}{' '}
              <span className="text-slate-500 dark:text-slate-400">
                ({timeLabel} WIB)
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
