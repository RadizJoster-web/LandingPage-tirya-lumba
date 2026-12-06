import { useEffect, useRef, useState } from 'react';
import {
  Area,
  AvailableInstructor,
  LessonPackage,
  Location,
  SessionSlot,
} from '@/types';
import { dayNameFromDate } from '@/lib/utils';
import { toErrorMessage } from '@/lib/http';
import { fetchMaster, fetchSessions, fetchInstructors } from './lib/api';

export { fetchMaster, fetchSessions, fetchInstructors };

interface UseMuridDataParams {
  locationId: string;
  areaId?: string;
  isCustomLocation?: boolean;
  firstMeetDate: string;
  sessionName: string;
  packageId?: string;
  onError?: (msg: string) => void;
}

export function useMuridData({
  locationId,
  areaId,
  isCustomLocation,
  firstMeetDate,
  sessionName,
  packageId,
  onError,
}: UseMuridDataParams) {
  const [areas, setAreas] = useState<Area[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [packages, setPackages] = useState<LessonPackage[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const [sessionState, setSessionState] = useState<{
    key: string;
    rows: SessionSlot[];
  } | null>(null);
  const [instructorState, setInstructorState] = useState<{
    key: string;
    rows: AvailableInstructor[];
  } | null>(null);

  const onErrorRef = useRef(onError);
  useEffect(() => {
    onErrorRef.current = onError;
  });

  useEffect(() => {
    let active = true;
    fetchMaster()
      .then((data) => {
        if (!active) return;
        setAreas(data.areas);
        setLocations(data.locations);
        setPackages(data.packages);
      })
      .catch((err) => {
        if (active) onErrorRef.current?.(toErrorMessage(err));
      })
      .finally(() => {
        if (active) setIsLoadingData(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const dayOfWeek = dayNameFromDate(firstMeetDate);
  const locOrArea = isCustomLocation ? (areaId ? `AREA:${areaId}` : '') : locationId;
  const sessionKey = locOrArea && dayOfWeek ? `${locOrArea}|${dayOfWeek}` : '';

  const selectedPkg = packages.find((p) => p.id === packageId);
  const packageType = isCustomLocation || selectedPkg?.type === 'Privat'
    ? 'PRIVAT'
    : selectedPkg
      ? 'REGULER'
      : undefined;

  const instructorKey =
    sessionKey && sessionName
      ? `${sessionKey}|${sessionName}|${packageType ?? ''}`
      : '';

  useEffect(() => {
    if (!sessionKey) return;
    const [target, day] = sessionKey.split('|');
    const custom = target.startsWith('AREA:');
    const targetId = custom ? target.slice(5) : target;
    let active = true;
    fetchSessions(custom ? '' : targetId, day, custom ? targetId : undefined, custom)
      .then((rows) => {
        if (active) setSessionState({ key: sessionKey, rows });
      })
      .catch((err) => {
        if (active) onErrorRef.current?.(toErrorMessage(err));
      });
    return () => {
      active = false;
    };
  }, [sessionKey]);

  useEffect(() => {
    if (!instructorKey) return;
    const [target, day, sName] = instructorKey.split('|');
    const custom = target.startsWith('AREA:');
    const targetId = custom ? target.slice(5) : target;
    let active = true;
    fetchInstructors({
      locationId: custom ? '' : targetId,
      areaId: custom ? targetId : undefined,
      isCustomLocation: custom,
      dayOfWeek: day,
      sessionName: sName,
      packageType,
    })
      .then((rows) => {
        if (active) setInstructorState({ key: instructorKey, rows });
      })
      .catch((err) => {
        if (active) onErrorRef.current?.(toErrorMessage(err));
      });
    return () => {
      active = false;
    };
  }, [instructorKey, packageType]);

  return {
    areas,
    locations,
    packages,
    isLoadingData,
    sessions: sessionState?.key === sessionKey ? sessionState.rows : [],
    sessionLoading: Boolean(sessionKey) && sessionState?.key !== sessionKey,
    instructors:
      instructorState?.key === instructorKey ? instructorState.rows : [],
    instructorLoading:
      Boolean(instructorKey) && instructorState?.key !== instructorKey,
  };
}
