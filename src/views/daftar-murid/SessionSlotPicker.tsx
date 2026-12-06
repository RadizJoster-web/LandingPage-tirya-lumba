import React from 'react';
import { Clock } from 'lucide-react';
import { SessionSlot } from '@/types';
import { isSessionPassedToday } from './lib/sessionTimeHelper';

interface SessionSlotPickerProps {
  firstMeetDate: string;
  sessions: SessionSlot[];
  sessionLoading: boolean;
  sessionName: string;
  setSessionName: (name: string) => void;
}

export const SessionSlotPicker: React.FC<SessionSlotPickerProps> = ({
  firstMeetDate, sessions, sessionLoading, sessionName, setSessionName,
}) => {
  const allSessionsPassed =
    sessions.length > 0 && sessions.every((s) => isSessionPassedToday(firstMeetDate, s.startTime));

  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
        Pilihan Sesi Jam Latihan *
      </label>
      {!firstMeetDate ? (
        <p className="text-xs text-slate-400 italic p-3 bg-slate-50 rounded-lg border border-slate-200/60 dark:bg-slate-900 dark:border-slate-800">
          Pilih tanggal mulai les terlebih dahulu untuk melihat jadwal sesi yang aktif di kolam ini.
        </p>
      ) : sessionLoading ? (
        <p className="text-xs text-slate-400 p-3 bg-slate-50 rounded-lg border border-slate-200/60 flex items-center gap-2">
          <span className="w-3.5 h-3.5 border-2 border-[#00B4D8] border-t-transparent rounded-full animate-spin" />
          Memuat sesi yang tersedia...
        </p>
      ) : sessions.length === 0 ? (
        <p className="text-xs text-amber-700 bg-amber-50 p-3 rounded-lg border border-amber-200">
          Tidak ada sesi latihan terdaftar pada hari tersebut di kolam ini. Silakan coba pilih hari atau tanggal lain.
        </p>
      ) : (
        <div className="space-y-2.5">
          {allSessionsPassed && (
            <p className="text-xs text-amber-700 bg-amber-50 p-3 rounded-lg border border-amber-200">
              Semua sesi latihan untuk hari ini sudah terlewat. Silakan pilih tanggal mulai les mulai besok.
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {sessions.map((session) => {
              const isPassed = isSessionPassedToday(firstMeetDate, session.startTime);
              const isSelected = !isPassed && sessionName === session.sessionName;
              return (
                <button
                  key={session.id}
                  type="button"
                  disabled={isPassed}
                  onClick={() => !isPassed && setSessionName(session.sessionName)}
                  className={`p-3 rounded-xl border text-left transition-all duration-200 flex items-center justify-between ${
                    isPassed
                      ? 'border-slate-200 bg-slate-100/80 text-slate-400 cursor-not-allowed opacity-70 dark:bg-slate-900/50 dark:border-slate-800'
                      : isSelected
                        ? 'border-[#00B4D8] bg-[#E0FBFC] text-[#0077B6] font-bold shadow-xs'
                        : 'border-gray-200 bg-white text-slate-700 hover:border-[#00B4D8]/50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'
                  }`}
                >
                  <div>
                    <span className="block text-xs font-bold">{session.sessionName}</span>
                    <span className="block text-[11px] text-slate-400 font-normal">
                      {session.startTime} – {session.endTime}
                    </span>
                  </div>
                  {isPassed ? (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-500">
                      Lewat
                    </span>
                  ) : (
                    <Clock className={`w-4 h-4 ${isSelected ? 'text-[#0077B6]' : 'text-slate-300'}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
