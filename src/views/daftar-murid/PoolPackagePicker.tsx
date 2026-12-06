import React from 'react';
import { Area, LessonPackage, Location } from '@/types';
import { Select } from '@/components/ui/Select';
import { ClassTypePicker } from './ClassTypePicker';
import { PoolLocationTabs } from './PoolLocationTabs';

interface PoolPackagePickerProps {
  classTypes: string[];
  classType: string;
  onSelectClassType: (type: string) => void;
  areas: Area[];
  areaId: string;
  setAreaId: (id: string) => void;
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
  isLoadingData: boolean;
}

const SectionHeader: React.FC<{ step: number; title: string; subtitle?: string }> = ({
  step, title, subtitle,
}) => (
  <div className="flex items-center gap-2.5 mb-2.5">
    <span className="w-5 h-5 rounded-full bg-[#0077B6] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
      {step}
    </span>
    <div>
      <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D3557] dark:text-slate-100">
        {title}
      </h3>
      {subtitle && <p className="text-[11px] text-slate-400">{subtitle}</p>}
    </div>
  </div>
);

export const PoolPackagePicker: React.FC<PoolPackagePickerProps> = ({
  classTypes, classType, onSelectClassType,
  areas, areaId, setAreaId,
  areaLocations, locationId, onSelectLocation,
  isCustomLocation, onToggleCustomLocation, customLocationName, setCustomLocationName,
  locationPackages, packageId, setPackageId, isLoadingData,
}) => {
  const isPrivatClass = classType.toLowerCase().includes('privat');

  return (
    <div className="space-y-5">
      {/* Header 1: Pilih Tipe Kelas */}
      <div>
        <SectionHeader
          step={1}
          title="Pilih Tipe Kelas *"
          subtitle="Tentukan jenis kelas renang yang diinginkan terlebih dahulu."
        />
        <ClassTypePicker
          classTypes={classTypes}
          classType={classType}
          onSelectClassType={onSelectClassType}
          isLoadingData={isLoadingData}
        />
      </div>

      {/* Header 2: Pilih Wilayah / Area */}
      <div>
        <SectionHeader
          step={2}
          title="Pilih Wilayah / Area *"
          subtitle="Pilih wilayah tempat kolam renang atau apartemen Anda berada."
        />
        <Select
          label="Wilayah / Area *"
          value={areaId}
          onChange={(e) => setAreaId(e.target.value)}
          disabled={isLoadingData || !classType}
          helperText={
            !classType ? 'Pilih tipe kelas terlebih dahulu'
              : isLoadingData ? 'Memuat wilayah...'
                : areas.length === 0 ? 'Belum ada wilayah.' : undefined
          }
        >
          <option value="">{!classType ? 'Pilih tipe kelas dahulu' : 'Pilih Wilayah'}</option>
          {areas.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </Select>
      </div>

      {/* Header 3: Pilih Lokasi Kolam (Sub-menu sejajar Kolam Mitra & Kolam Privat) */}
      <div>
        <SectionHeader
          step={3}
          title="Pilih Lokasi Kolam *"
          subtitle={
            isPrivatClass
              ? 'Pilih berlatih di Kolam Mitra atau di Kolam Privat / Apartemen Anda.'
              : 'Pilih kolam renang mitra yang tersedia di wilayah terpilih.'
          }
        />
        {!classType || !areaId ? (
          <p className="text-xs text-slate-400 italic p-3 bg-slate-50 rounded-lg border border-slate-200/60 dark:bg-slate-900 dark:border-slate-800">
            Pilih tipe kelas dan wilayah terlebih dahulu untuk memilih lokasi kolam renang.
          </p>
        ) : (
          <PoolLocationTabs
            isPrivatClass={isPrivatClass}
            areaLocations={areaLocations}
            locationId={locationId}
            onSelectLocation={onSelectLocation}
            isCustomLocation={isCustomLocation}
            onToggleCustomLocation={onToggleCustomLocation}
            customLocationName={customLocationName}
            setCustomLocationName={setCustomLocationName}
            locationPackages={locationPackages}
            packageId={packageId}
            setPackageId={setPackageId}
          />
        )}
      </div>
    </div>
  );
};
