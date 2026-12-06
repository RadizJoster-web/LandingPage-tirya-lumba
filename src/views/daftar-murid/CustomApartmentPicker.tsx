import React from 'react';
import { Building2, Info } from 'lucide-react';
import { Input } from '@/components/ui/Input';

interface CustomApartmentPickerProps {
  areaSelected: boolean;
  isCustomLocation: boolean;
  onToggle: (enabled: boolean) => void;
  customLocationName: string;
  onChangeName: (val: string) => void;
}

export const CustomApartmentPicker: React.FC<CustomApartmentPickerProps> = ({
  areaSelected,
  isCustomLocation,
  onToggle,
  customLocationName,
  onChangeName,
}) => {
  if (!areaSelected) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-900/60">
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={isCustomLocation}
          onChange={(e) => onToggle(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0077B6] focus:ring-[#00B4D8]"
        />
        <div className="space-y-0.5">
          <span className="flex items-center gap-1.5 text-xs font-bold text-[#1D3557] dark:text-slate-100">
            <Building2 className="w-3.5 h-3.5 text-[#0077B6]" />
            Kelas Privat di Kolam Apartemen / Lokasi Sendiri
          </span>
          <span className="block text-[11px] text-slate-500 dark:text-slate-400">
            Centang jika lokasi kolam tidak ada di daftar dan Anda ingin pelatih datang ke kolam apartemen Anda.
          </span>
        </div>
      </label>

      {isCustomLocation && (
        <div className="space-y-2.5 pt-1 animate-fade-in">
          <Input
            label="Nama & Alamat Lengkap Apartemen *"
            placeholder="Contoh: Apartemen Silk Town Tower Alexandria, Alam Sutera"
            value={customLocationName}
            onChange={(e) => onChangeName(e.target.value)}
            required
          />
          <div className="flex items-start gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs text-[#0077B6] dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Catatan Penting:</strong> Pastikan apartemen Anda berada di <strong>area/wilayah yang sama</strong> dengan Area yang Anda pilih di atas agar pelatih di area tersebut dapat menjangkau lokasi Anda.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
