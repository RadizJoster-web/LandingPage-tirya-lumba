import React from 'react';
import { Building2, Check, Info, MapPin } from 'lucide-react';
import { LessonPackage, Location } from '@/types';
import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { formatRupiah } from '@/lib/utils';

interface PoolLocationTabsProps {
  isPrivatClass: boolean;
  areaLocations: Location[];
  locationId: string;
  onSelectLocation: (id: string) => void;
  isCustomLocation: boolean;
  onToggleCustomLocation: (enabled: boolean) => void;
  customLocationName: string;
  setCustomLocationName: (val: string) => void;
  locationPackages: LessonPackage[];
  packageId: string;
  setPackageId: (id: string) => void;
}

export const PoolLocationTabs: React.FC<PoolLocationTabsProps> = ({
  isPrivatClass, areaLocations, locationId, onSelectLocation,
  isCustomLocation, onToggleCustomLocation, customLocationName, setCustomLocationName,
  locationPackages, packageId, setPackageId,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-4 dark:border-slate-800 dark:bg-slate-900/50">
      {/* Sub-menu pilihan lokasi sejajar: Kolam Mitra vs Kolam Privat */}
      <div
        role="tablist"
        aria-label="Pilihan jenis lokasi kolam"
        className={`grid gap-2.5 ${isPrivatClass ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}
      >
        <button
          type="button"
          role="tab"
          aria-selected={!isCustomLocation}
          onClick={() => onToggleCustomLocation(false)}
          className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${
            !isCustomLocation
              ? 'border-[#00B4D8] bg-white text-[#0077B6] shadow-xs dark:bg-slate-900'
              : 'border-slate-200 bg-white/60 text-slate-600 hover:border-[#00B4D8]/50 dark:bg-slate-950/40 dark:border-slate-800 dark:text-slate-300'
          }`}
        >
          <MapPin className={`w-4 h-4 shrink-0 ${!isCustomLocation ? 'text-[#0077B6]' : 'text-slate-400'}`} />
          <div>
            <span className="block text-xs font-bold">Kolam Mitra</span>
            <span className="block text-[11px] text-slate-500 font-normal">
              Pilih kolam renang mitra di area ini
            </span>
          </div>
        </button>

        {isPrivatClass && (
          <button
            type="button"
            role="tab"
            aria-selected={isCustomLocation}
            onClick={() => onToggleCustomLocation(true)}
            className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${
              isCustomLocation
                ? 'border-[#00B4D8] bg-white text-[#0077B6] shadow-xs dark:bg-slate-900'
                : 'border-slate-200 bg-white/60 text-slate-600 hover:border-[#00B4D8]/50 dark:bg-slate-950/40 dark:border-slate-800 dark:text-slate-300'
            }`}
          >
            <Building2 className={`w-4 h-4 shrink-0 ${isCustomLocation ? 'text-[#0077B6]' : 'text-slate-400'}`} />
            <div>
              <span className="block text-xs font-bold">Kolam Privat / Apartemen</span>
              <span className="block text-[11px] text-slate-500 font-normal">
                Pelatih datang ke kolam apartemen Anda
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Form input lokasi sesuai tab aktif */}
      {!isCustomLocation ? (
        <Select
          label="Pilih Lokasi Kolam Mitra *"
          value={locationId}
          onChange={(e) => onSelectLocation(e.target.value)}
          disabled={areaLocations.length === 0}
          helperText={areaLocations.length === 0 ? 'Belum ada kolam mitra di wilayah ini.' : undefined}
        >
          <option value="">{areaLocations.length === 0 ? 'Tidak ada kolam' : 'Pilih Kolam Renang'}</option>
          {areaLocations.map((loc) => (
            <option key={loc.id} value={loc.id}>{loc.name}</option>
          ))}
        </Select>
      ) : (
        <div className="space-y-2.5 animate-fade-in">
          <Input
            label="Nama & Alamat Lengkap Apartemen / Kolam Pribadi *"
            placeholder="Contoh: Apartemen Silk Town Tower Alexandria, Alam Sutera"
            value={customLocationName}
            onChange={(e) => setCustomLocationName(e.target.value)}
            required
          />
          <div className="flex items-start gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs text-[#0077B6] dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Catatan Penting:</strong> Pastikan apartemen/kolam pribadi Anda berada di{' '}
              <strong>wilayah/area yang sama</strong> dengan Area yang dipilih di atas agar pelatih di area tersebut dapat menjangkau lokasi Anda.
            </span>
          </div>
        </div>
      )}

      {/* Ringkasan paket yang cocok & otomatis terpilih */}
      {(locationId || isCustomLocation) && locationPackages.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {locationPackages.map((pkg) => {
            const isSelected = packageId === pkg.id;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setPackageId(pkg.id)}
                className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'border-[#00B4D8] bg-white shadow-xs dark:bg-slate-900'
                    : 'border-slate-200 bg-white/70 hover:border-[#00B4D8]/50 dark:bg-slate-950/40 dark:border-slate-800'
                }`}
              >
                <div>
                  <span className="text-[11px] font-bold text-[#1D3557] dark:text-slate-100 block">
                    Paket {pkg.type || 'Reguler'} ({pkg.sessionCount || 4} Sesi)
                  </span>
                  <span className="font-heading font-extrabold text-sm text-[#0077B6] tabular-nums">
                    {formatRupiah(pkg.price)}
                  </span>
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${isSelected ? 'bg-[#00B4D8] border-[#00B4D8] text-white' : 'border-slate-300'}`}>
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
