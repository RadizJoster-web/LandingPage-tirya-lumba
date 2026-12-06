import React from 'react';
import { Check, Sparkles, Users } from 'lucide-react';

interface ClassTypePickerProps {
  classTypes: string[];
  classType: string;
  onSelectClassType: (type: string) => void;
  isLoadingData: boolean;
}

export const ClassTypePicker: React.FC<ClassTypePickerProps> = ({
  classTypes,
  classType,
  onSelectClassType,
  isLoadingData,
}) => {
  if (isLoadingData) {
    return (
      <p className="text-xs text-slate-400 p-3 bg-slate-50 rounded-lg border border-slate-200/60 dark:bg-slate-900 dark:border-slate-800">
        Memuat pilihan tipe kelas...
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {classTypes.map((type) => {
        const isSelected = classType.toLowerCase() === type.toLowerCase();
        const isPrivat = type.toLowerCase().includes('privat');
        return (
          <button
            key={type}
            type="button"
            onClick={() => onSelectClassType(type)}
            aria-pressed={isSelected}
            className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-start justify-between gap-3 ${
              isSelected
                ? 'border-[#00B4D8] bg-[#E0FBFC]/40 shadow-xs dark:bg-sky-950/30'
                : 'border-gray-200 bg-white hover:border-[#00B4D8]/60 dark:bg-slate-900 dark:border-slate-800'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  isSelected
                    ? 'bg-[#0077B6] text-white'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {isPrivat ? <Sparkles className="w-4 h-4" /> : <Users className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-heading font-bold text-sm text-[#1D3557] dark:text-slate-100 block">
                  Kelas {type}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  {isPrivat
                    ? '1-on-1 intensif • Kolam Mitra atau Kolam Apartemen'
                    : 'Kelas kelompok di kolam renang mitra'}
                </span>
              </div>
            </div>
            <div
              className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                isSelected ? 'bg-[#00B4D8] border-[#00B4D8] text-white' : 'border-slate-300'
              }`}
            >
              {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
          </button>
        );
      })}
    </div>
  );
};
