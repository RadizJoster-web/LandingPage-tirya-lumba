import React from 'react';
import { Area, LessonPackage, Location } from '@/types';
import { Select } from '@/components/ui/Select';
import { formatRupiah } from '@/lib/utils';
import { Check, Ticket } from 'lucide-react';

interface PoolPackagePickerProps {
  areas: Area[];
  areaId: string;
  setAreaId: (id: string) => void;
  areaLocations: Location[];
  locationId: string;
  onSelectLocation: (id: string) => void;
  locationPackages: LessonPackage[];
  packageId: string;
  setPackageId: (id: string) => void;
  isLoadingData: boolean;
}

export const PoolPackagePicker: React.FC<PoolPackagePickerProps> = ({
  areas,
  areaId,
  setAreaId,
  areaLocations,
  locationId,
  onSelectLocation,
  locationPackages,
  packageId,
  setPackageId,
  isLoadingData,
}) => {
  const selectedPool = areaLocations.find((l) => l.id === locationId);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Wilayah Kolam *"
          value={areaId}
          onChange={(e) => setAreaId(e.target.value)}
          disabled={isLoadingData}
          helperText={isLoadingData ? 'Memuat wilayah...' : areas.length === 0 ? 'Belum ada wilayah.' : undefined}
        >
          <option value="">Pilih Wilayah</option>
          {areas.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </Select>

        <Select
          label="Lokasi Kolam Renang *"
          value={locationId}
          onChange={(e) => onSelectLocation(e.target.value)}
          disabled={!areaId || areaLocations.length === 0}
          helperText={!areaId ? 'Pilih wilayah dahulu' : areaLocations.length === 0 ? 'Belum ada kolam.' : undefined}
        >
          <option value="">
            {!areaId ? 'Pilih wilayah dahulu' : areaLocations.length === 0 ? 'Tidak ada kolam' : 'Pilih Kolam Renang'}
          </option>
          {areaLocations.map((loc) => (
            <option key={loc.id} value={loc.id}>{loc.name}</option>
          ))}
        </Select>
      </div>

      {selectedPool?.ticketInfo && (
        <div className="flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50/80 px-3.5 py-2.5 text-xs text-[#0077B6] dark:bg-sky-950/30 dark:border-sky-900 dark:text-sky-300">
          <Ticket className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            <strong>Info Tiket &amp; Kolam:</strong> {selectedPool.ticketInfo}
          </span>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
          Pilihan Paket Kursus Renang *
        </label>
        {!locationId ? (
          <p className="text-xs text-slate-400 italic p-3 bg-slate-50 rounded-lg border border-slate-200/60 dark:bg-slate-900 dark:border-slate-800">
            Pilih lokasi kolam renang terlebih dahulu untuk melihat paket yang tersedia.
          </p>
        ) : locationPackages.length === 0 ? (
          <p className="text-xs text-amber-700 bg-amber-50 p-3 rounded-lg border border-amber-200">
            Belum ada paket les yang terdaftar untuk kolam ini.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {locationPackages.map((pkg) => {
              const isSelected = packageId === pkg.id;
              const typeName = pkg.type || 'Reguler';
              const isPrivat = typeName.toLowerCase().includes('privat');
              const isAtlit = typeName.toLowerCase().includes('atlit') || typeName.toLowerCase().includes('prestasi');
              const ageBadge =
                pkg.ageCategory === 'ANAK' ? 'Anak (< 15 thn)'
                  : pkg.ageCategory === 'DEWASA' ? 'Dewasa (≥ 15 thn)'
                    : null;

              return (
                <div
                  key={pkg.id}
                  onClick={() => setPackageId(pkg.id)}
                  className={`relative p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#00B4D8] bg-[#E0FBFC]/30 shadow-xs'
                      : 'border-gray-200 bg-white hover:border-[#00B4D8]/50 dark:bg-slate-900 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        {isPrivat ? '1-on-1 Intensif' : isAtlit ? 'Program Bulanan' : 'Kelas Kelompok'}
                      </span>
                      <h4 className="font-heading font-bold text-sm text-[#1D3557] dark:text-slate-100">
                        Paket {typeName} {ageBadge ? `· ${ageBadge}` : ''}
                      </h4>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-[#00B4D8] border-[#00B4D8] text-white' : 'border-slate-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>

                  {pkg.description && (
                    <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {pkg.description}
                    </p>
                  )}

                  <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-baseline justify-between">
                    <div>
                      <span className="font-heading font-extrabold text-sm text-[#0077B6] tabular-nums block">
                        {formatRupiah(pkg.price)}
                      </span>
                      {typeof pkg.registrationFee === 'number' && pkg.registrationFee > 0 && (
                        <span className="text-[10px] text-slate-400 block">
                          + Daftar baru {formatRupiah(pkg.registrationFee)}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400">
                      {isAtlit ? 'Per Bulan' : `${pkg.sessionCount || 4} Sesi`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
