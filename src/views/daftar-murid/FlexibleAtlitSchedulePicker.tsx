import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Info } from 'lucide-react';
import { FlexibleScheduleSlot, SessionSlot } from '@/types';
import { dayNameFromDate } from '@/lib/utils';
import { fetchSessions } from './lib/api';
import { getNextMondayLocalStr, getWeekBoundsStr } from './lib/sessionTimeHelper';

interface Props {
  locationId: string;
  slots: FlexibleScheduleSlot[];
  onChange: (next: FlexibleScheduleSlot[]) => void;
}

const INPUT_CLS =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-[#1D3557] disabled:opacity-60 focus:border-[#00B4D8] focus:outline-none dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100';

export const FlexibleAtlitSchedulePicker: React.FC<Props> = ({ locationId, slots, onChange }) => {
  const nextMondayStr = getNextMondayLocalStr();
  const [sessionCache, setSessionCache] = useState<Record<string, SessionSlot[]>>({});
  const [loadingDays, setLoadingDays] = useState<Record<string, boolean>>({});
  const [sameDateWarn, setSameDateWarn] = useState(false);

  const slot1 = slots[0] ?? { date: '', sessionName: '' };
  const slot2 = slots[1] ?? { date: '', sessionName: '' };
  const weekBounds = slot1.date ? getWeekBoundsStr(slot1.date) : null;

  useEffect(() => {
    if (!locationId) return;
    const neededDays = new Set<string>();
    for (const s of [slot1, slot2]) {
      if (!s.date) continue;
      const day = dayNameFromDate(s.date);
      const key = `${locationId}|${day}`;
      if (day && !sessionCache[key] && !loadingDays[key]) neededDays.add(day);
    }
    neededDays.forEach((day) => {
      const key = `${locationId}|${day}`;
      setLoadingDays((prev) => ({ ...prev, [key]: true }));
      fetchSessions(locationId, day)
        .then((list) => setSessionCache((prev) => ({ ...prev, [key]: list })))
        .catch(() => setSessionCache((prev) => ({ ...prev, [key]: [] })))
        .finally(() => setLoadingDays((prev) => ({ ...prev, [key]: false })));
    });
  }, [locationId, slot1.date, slot2.date, sessionCache, loadingDays]);

  const handleDate1 = (val: string) => {
    setSameDateWarn(false);
    if (val && val < nextMondayStr) return;
    const b = val ? getWeekBoundsStr(val) : null;
    const keep2 = Boolean(val && b && slot2.date && slot2.date !== val && slot2.date >= b.weekStart && slot2.date <= b.weekEnd);
    onChange([{ date: val, sessionName: '' }, keep2 ? slot2 : { date: '', sessionName: '' }]);
  };

  const handleDate2 = (val: string) => {
    if (!slot1.date || !weekBounds) return;
    if (val === slot1.date) { setSameDateWarn(true); return; }
    if (val && (val < weekBounds.weekStart || val > weekBounds.weekEnd || val < nextMondayStr)) return;
    setSameDateWarn(false);
    onChange([slot1, { date: val, sessionName: '' }]);
  };

  const updateSession = (idx: 0 | 1, sessionName: string) => {
    const next: FlexibleScheduleSlot[] = [slot1, slot2];
    next[idx] = { ...next[idx], sessionName };
    onChange(next);
  };

  const renderSlotCard = (idx: 0 | 1, slot: FlexibleScheduleSlot) => {
    const day = slot.date ? dayNameFromDate(slot.date) : '';
    const key = `${locationId}|${day}`;
    const daySessions = day ? (sessionCache[key] ?? []) : [];
    const isLoading = Boolean(day && loadingDays[key]);
    const isSecond = idx === 1;

    return (
      <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2.5 dark:bg-slate-900/50 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0077B6]">
            <Calendar className="w-3.5 h-3.5" />
            Pertemuan {idx + 1} / Minggu *
          </span>
          {day && <span className="text-[11px] font-semibold text-slate-500">{day}</span>}
        </div>
        <input
          type="date"
          min={isSecond ? (weekBounds?.weekStart ?? nextMondayStr) : nextMondayStr}
          max={isSecond ? weekBounds?.weekEnd : undefined}
          disabled={isSecond && !slot1.date}
          value={slot.date}
          onChange={(e) => (isSecond ? handleDate2(e.target.value) : handleDate1(e.target.value))}
          required
          className={INPUT_CLS}
        />
        {isSecond && sameDateWarn && (
          <p className="text-[11px] font-medium text-amber-700">
            Pilih tanggal lain di minggu yang sama (berbeda dari Pertemuan 1).
          </p>
        )}
        <select
          value={slot.sessionName}
          onChange={(e) => updateSession(idx, e.target.value)}
          disabled={!slot.date || isLoading || daySessions.length === 0}
          required
          className={INPUT_CLS}
        >
          <option value="">
            {!slot.date ? (isSecond && !slot1.date ? 'Pilih tanggal Pertemuan 1 dulu' : 'Pilih tanggal dahulu')
              : isLoading ? 'Memuat sesi...'
              : daySessions.length === 0 ? 'Tidak ada sesi di hari ini'
              : 'Pilih Sesi Jam Latihan'}
          </option>
          {daySessions.map((s) => (
            <option key={s.id} value={s.sessionName}>
              {s.sessionName} ({s.startTime}–{s.endTime})
            </option>
          ))}
        </select>
      </div>
    );
  };

  const day1 = slot1.date ? dayNameFromDate(slot1.date) : '';
  const day2 = slot2.date ? dayNameFromDate(slot2.date) : '';

  return (
    <div className="space-y-3">
      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-800">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          <strong>Kelas Atlit (1 Bulan · 2×/Minggu = 8 Sesi):</strong> Pilih 2 tanggal berbeda dalam 1 minggu yang sama mulai minggu depan (tidak bisa minggu ini). Pola hari &amp; sesi ini berlaku rutin selama 4 minggu (8 pertemuan).
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {renderSlotCard(0, slot1)}
        {renderSlotCard(1, slot2)}
      </div>
      {day1 && slot1.sessionName && day2 && slot2.sessionName && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2 text-xs text-emerald-800">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>
            Pola rutin 1 bulan (8 sesi): <strong>{day1} ({slot1.sessionName})</strong> &amp; <strong>{day2} ({slot2.sessionName})</strong> selama 4 minggu berturut-turut.
          </span>
        </div>
      )}
    </div>
  );
};
