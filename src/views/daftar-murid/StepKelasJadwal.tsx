import React from 'react';
import { MuridStep2Props } from './types';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { CoachSelector } from './CoachSelector';
import { PoolPackagePicker } from './PoolPackagePicker';
import { SessionSlotPicker } from './SessionSlotPicker';
import { FlexibleAtlitSchedulePicker } from './FlexibleAtlitSchedulePicker';
import { getLocalTodayStr } from './lib/sessionTimeHelper';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const StepKelasJadwal: React.FC<MuridStep2Props> = ({
  areas,
  areaId,
  setAreaId,
  areaLocations,
  locationId,
  onSelectLocation,
  locationPackages,
  packageId,
  setPackageId,
  isAtlitPackage,
  flexibleSchedules,
  setFlexibleSchedules,
  firstMeetDate,
  setFirstMeetDate,
  sessions,
  sessionLoading,
  sessionName,
  setSessionName,
  instructors,
  instructorLoading,
  instructorId,
  setInstructorId,
  isLoadingData,
  onSubmit,
  onBack,
}) => {
  const todayStr = getLocalTodayStr();

  return (
    <form onSubmit={onSubmit} className="space-y-6 animate-fade-in">
      <PoolPackagePicker
        areas={areas}
        areaId={areaId}
        setAreaId={setAreaId}
        areaLocations={areaLocations}
        locationId={locationId}
        onSelectLocation={onSelectLocation}
        locationPackages={locationPackages}
        packageId={packageId}
        setPackageId={setPackageId}
        isLoadingData={isLoadingData}
      />

      {isAtlitPackage && locationId ? (
        <FlexibleAtlitSchedulePicker
          locationId={locationId}
          slots={flexibleSchedules}
          onChange={setFlexibleSchedules}
        />
      ) : (
        <div className="space-y-4">
          <Input
            label="Tanggal Mulai Les Pertama *"
            type="date"
            min={todayStr}
            value={firstMeetDate}
            onChange={(e) => setFirstMeetDate(e.target.value)}
            required
          />

          <SessionSlotPicker
            firstMeetDate={firstMeetDate}
            sessions={sessions}
            sessionLoading={sessionLoading}
            sessionName={sessionName}
            setSessionName={setSessionName}
          />
        </div>
      )}

      <CoachSelector
        sessionReady={
          isAtlitPackage
            ? Boolean(
                locationId &&
                flexibleSchedules[0]?.date &&
                flexibleSchedules[0]?.sessionName &&
                flexibleSchedules[1]?.date &&
                flexibleSchedules[1]?.sessionName &&
                !(
                  flexibleSchedules[0].date === flexibleSchedules[1].date &&
                  flexibleSchedules[0].sessionName === flexibleSchedules[1].sessionName
                ),
              )
            : Boolean(locationId && firstMeetDate && sessionName)
        }
        availableCoaches={instructors}
        isLoading={instructorLoading}
        coachId={instructorId}
        setCoachId={setInstructorId}
      />

      <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
        <Button
          type="button"
          variant="outline"
          size="md"
          isFullRounded={false}
          onClick={onBack}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="md"
          isFullRounded={false}
          className="font-semibold flex items-center gap-2"
        >
          <span>Lanjut ke Pembayaran</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
};
