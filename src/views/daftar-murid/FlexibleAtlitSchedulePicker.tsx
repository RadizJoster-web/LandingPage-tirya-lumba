import React, { useEffect, useState } from 'react';
import { Calendar, Info } from 'lucide-react';
import { FlexibleScheduleSlot, SessionSlot } from '@/types';
import { dayNameFromDate } from '@/lib/utils';
import { fetchSessions } from './lib/api';
import { getLocalTodayStr, isSessionPassedToday } from './lib/sessionTimeHelper';

interface FlexibleAtlitSchedulePickerProps {
  locationId: string;
  slots: FlexibleScheduleSlot[];
  onChange: (next: FlexibleScheduleSlot[]) => void;
}

export const FlexibleAtlitSchedulePicker: React.FC<FlexibleAtlitSchedulePickerProps> = ({
  locationId, slots, onChange,
}) => {
  const todayStr = getLocalTodayStr();
  const [sessionCache, setSessionCache] = useState<Record<string, SessionSlot[]>>({});
  const [loadingDays, setLoadingDays] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!locationId) return;
    const neededDays = new Set<string>();
    for (const s of slots) {
      if (!s.date) continue;
      const day = dayNameFromDate(s.date);
      const cacheKey = `${locationId}|${day}`;
      if (day && !sessionCache[cacheKey] && !loadingDays[cacheKey]) {
        neededDays.add(day);
      }
    }
    if (neededDays.size === 0) return;

    neededDays.forEach((day) => {
      const cacheKey = `${locationId}|${day}`;
      setLoadingDays((prev) => ({ ...prev, [cacheKey]: true }));
      fetchSessions(locationId, day)
        .then((list) => setSessionCache((prev) => ({ ...prev, [cacheKey]: list })))
        .catch(() => setSessionCache((prev) => ({ ...prev, [cacheKey]: [] })))
        .finally(() => setLoadingDays((prev) => ({ ...prev, [cacheKey]: false })));
    });
  }, [locationId, slots, sessionCache, loadingDays]);

  const updateSlot = (index: number, patch: Partial<FlexibleScheduleSlot>) => {
    const next = slots.map((s, i) => (i === index ? { ...s, ...patch } : s));
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-800">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          <strong>Jadwal Fleksibel Kelas Atlit ({slots.length} Pertemuan):</strong> Pilih tanggal &amp; sesi untuk setiap pertemuan (tidak boleh sebelum waktu sekarang). Sesi yang tidak dihadiri tetap dihitung berjalan (hangus).
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {slots.map((slot, idx) => {
          const day = slot.date ? dayNameFromDate(slot.date) : '';
          const cacheKey = `${locationId}|${day}`;
          const daySessions = day ? (sessionCache[cacheKey] ?? []) : [];
          const isLoading = Boolean(day && loadingDays[cacheKey]);

          const takenSameDay = new Set(
            slots
              .filter((other, oi) => oi !== idx && other.date === slot.date && other.sessionName)
              .map((other) => other.sessionName),
          );

          return (
            <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2.5 dark:bg-slate-900/50 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0077B6]">
                  <Calendar className="w-3.5 h-3.5" />
                  Pertemuan {idx + 1} *
                </span>
                {day && <span className="text-[11px] font-semibold text-slate-400">{day}</span>}
              </div>

              <input
                type="date"
                min={todayStr}
                value={slot.date}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val && val < todayStr) return;
                  updateSlot(idx, { date: val, sessionName: '' });
                }}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-[#1D3557] focus:border-[#00B4D8] focus:outline-none dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100"
              />

              <select
                value={slot.sessionName}
                onChange={(e) => updateSlot(idx, { sessionName: e.target.value })}
                disabled={!slot.date || isLoading || daySessions.length === 0}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-[#1D3557] disabled:opacity-60 focus:border-[#00B4D8] focus:outline-none dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100"
              >
                <option value="">
                  {!slot.date ? 'Pilih tanggal dahulu' : isLoading ? 'Memuat sesi...' : daySessions.length === 0 ? 'Tidak ada sesi di hari ini' : 'Pilih Sesi Jam Latihan'}
                </option>
                {daySessions.map((s) => {
                  const passed = isSessionPassedToday(slot.date, s.startTime);
                  const dup = takenSameDay.has(s.sessionName);
                  return (
                    <option key={s.id} value={s.sessionName} disabled={passed || dup}>
                      {s.sessionName} ({s.startTime}–{s.endTime})
                      {passed ? ' — Lewat' : dup ? ' — Sudah dipilih' : ''}
                    </option>
                  );
                })}
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
};
