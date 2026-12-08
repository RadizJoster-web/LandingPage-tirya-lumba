import { useEffect, useRef, useState } from 'react';
import { Area, AvailableInstructor, LessonPackage, Location, SessionSlot } from '@/types';
import { dayNameFromDate } from '@/lib/utils';
import { toErrorMessage } from '@/lib/http';
import { fetchMaster, fetchSessions, fetchInstructors } from './lib/api';

export { fetchMaster, fetchSessions, fetchInstructors };

interface UseMuridDataParams {
  locationId: string;
  firstMeetDate: string;
  sessionName: string;
  secondMeetDate?: string;
  secondSessionName?: string;
  packageId?: string;
  onError?: (msg: string) => void;
}

export function useMuridData({
  locationId,
  firstMeetDate,
  sessionName,
  secondMeetDate,
  secondSessionName,
  packageId,
  onError,
}: UseMuridDataParams) {
  const [areas, setAreas] = useState<Area[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [packages, setPackages] = useState<LessonPackage[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const [sessionState, setSessionState] = useState<{ key: string; rows: SessionSlot[] } | null>(null);
  const [instructorState, setInstructorState] = useState<{ key: string; rows: AvailableInstructor[] } | null>(null);

  const onErrorRef = useRef(onError);
  useEffect(() => { onErrorRef.current = onError; });

  useEffect(() => {
    let active = true;
    fetchMaster()
      .then((data) => {
        if (!active) return;
        setAreas(data.areas);
        setLocations(data.locations);
        setPackages(data.packages);
      })
      .catch((err) => { if (active) onErrorRef.current?.(toErrorMessage(err)); })
      .finally(() => { if (active) setIsLoadingData(false); });
    return () => { active = false; };
  }, []);

  const dayOfWeek = dayNameFromDate(firstMeetDate);
  const secondDayOfWeek = secondMeetDate ? dayNameFromDate(secondMeetDate) : '';
  const sessionKey = locationId && dayOfWeek ? `${locationId}|${dayOfWeek}` : '';

  const selectedPkg = packages.find((p) => p.id === packageId);
  const normType = (selectedPkg?.type ?? '').trim().toLowerCase();
  const isAtlitPkg = normType.includes('atlit') || normType.includes('prestasi');
  const packageType: 'REGULER' | 'PRIVAT' | 'ATLIT' | undefined =
    normType.includes('privat') ? 'PRIVAT' : isAtlitPkg ? 'ATLIT' : selectedPkg ? 'REGULER' : undefined;

  const instructorKey = isAtlitPkg
    ? (sessionKey && sessionName && secondDayOfWeek && secondSessionName
        ? `${sessionKey}|${sessionName}|${secondDayOfWeek}|${secondSessionName}|${packageType ?? ''}`
        : '')
    : (sessionKey && sessionName
        ? `${sessionKey}|${sessionName}|||${packageType ?? ''}`
        : '');

  useEffect(() => {
    if (!sessionKey) return;
    const [locId, day] = sessionKey.split('|');
    let active = true;
    const run = async () => {
      try {
        const rows = await fetchSessions(locId, day);
        if (active) setSessionState({ key: sessionKey, rows });
      } catch (err) {
        await new Promise((r) => setTimeout(r, 500));
        if (!active) return;
        try {
          const retryRows = await fetchSessions(locId, day);
          if (active) setSessionState({ key: sessionKey, rows: retryRows });
        } catch {
          if (active) {
            setSessionState({ key: sessionKey, rows: [] });
            onErrorRef.current?.(toErrorMessage(err));
          }
        }
      }
    };
    void run();
    return () => { active = false; };
  }, [sessionKey]);

  useEffect(() => {
    if (!instructorKey) return;
    const [locId, day, sName, day2, sName2] = instructorKey.split('|');
    const query = {
      locationId: locId,
      dayOfWeek: day,
      sessionName: sName,
      ...(day2 && sName2 ? { secondDayOfWeek: day2, secondSessionName: sName2 } : {}),
      packageType,
    };
    let active = true;
    const run = async () => {
      try {
        const rows = await fetchInstructors(query);
        if (active) {
          onErrorRef.current?.('');
          setInstructorState({ key: instructorKey, rows });
        }
      } catch (err) {
        await new Promise((r) => setTimeout(r, 600));
        if (!active) return;
        try {
          const retryRows = await fetchInstructors(query);
          if (active) {
            onErrorRef.current?.('');
            setInstructorState({ key: instructorKey, rows: retryRows });
          }
        } catch {
          if (active) {
            setInstructorState({ key: instructorKey, rows: [] });
            onErrorRef.current?.(toErrorMessage(err));
          }
        }
      }
    };
    void run();
    return () => { active = false; };
  }, [instructorKey, packageType]);

  return {
    areas, locations, packages, isLoadingData,
    sessions: sessionState?.key === sessionKey ? sessionState.rows : [],
    sessionLoading: Boolean(sessionKey) && sessionState?.key !== sessionKey,
    instructors: instructorState?.key === instructorKey ? instructorState.rows : [],
    instructorLoading: Boolean(instructorKey) && instructorState?.key !== instructorKey,
  };
}
