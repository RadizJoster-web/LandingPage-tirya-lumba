import { useEffect, useMemo, useState } from 'react';
import { AuthUser, StudentRegistrationSnapshot } from '@/types';
import { calculateAge } from '@/lib/utils';
import { useMuridData } from './useMuridData';
import { useBiodataState } from './lib/useBiodataState';
import { useClassSelectionState } from './lib/useClassSelectionState';
import { saveDraft, loadDraft, clearDraft } from '@/lib/draftStorage';

export const MURID_DRAFT_KEY = 'tl_draft_murid';

export const isAtlitType = (type?: string) => {
  const t = (type ?? '').trim().toLowerCase();
  return t.includes('atlit') || t.includes('prestasi');
};

export function useMuridForm(
  userEmail: string,
  initialSnapshot?: StudentRegistrationSnapshot | null,
  currentUser?: AuthUser | null,
) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const bio = useBiodataState(initialSnapshot, currentUser);
  const sel = useClassSelectionState(setErrorMsg);

  useEffect(() => {
    if (!userEmail) return;
    const d = loadDraft<any>(MURID_DRAFT_KEY, userEmail);
    if (!d) return;
    if (d.step) setStep(d.step);
    if (d.name) bio.setName(d.name);
    if (d.birthPlace) bio.setBirthPlace(d.birthPlace);
    if (d.birthDate) bio.setBirthDate(d.birthDate);
    if (d.gender) bio.setGender(d.gender);
    if (d.address) bio.setAddress(d.address);
    if (d.phone) bio.setPhone(d.phone);
    if (d.schoolOrOffice) bio.setSchoolOrOffice(d.schoolOrOffice);
    if (d.shirtSize) bio.setShirtSize(d.shirtSize);
    if (d.areaId) sel.setAreaId(d.areaId);
    if (d.locationId) sel.setLocationId(d.locationId);
    if (d.packageId) sel.setPackageId(d.packageId);
    if (d.firstMeetDate) sel.setFirstMeetDate(d.firstMeetDate);
    if (d.sessionName) sel.setSessionName(d.sessionName);
    if (Array.isArray(d.flexibleSchedules)) sel.setFlexibleSchedules(d.flexibleSchedules);
    if (d.instructorId) sel.setInstructorId(d.instructorId);
    if (d.paymentMethod) sel.setPaymentMethod(d.paymentMethod);
  }, [userEmail]);

  const persistDraft = (nextStep?: 1 | 2 | 3, extra?: Record<string, unknown>) => {
    saveDraft(
      MURID_DRAFT_KEY,
      {
        step: nextStep ?? step,
        name: bio.name, birthPlace: bio.birthPlace, birthDate: bio.birthDate,
        gender: bio.gender, address: bio.address, phone: bio.phone,
        schoolOrOffice: bio.schoolOrOffice, shirtSize: bio.shirtSize,
        areaId: sel.areaId, locationId: sel.locationId, packageId: sel.packageId,
        firstMeetDate: sel.firstMeetDate, sessionName: sel.sessionName,
        flexibleSchedules: sel.flexibleSchedules, instructorId: sel.instructorId,
        paymentMethod: sel.paymentMethod, ...extra,
      },
      userEmail,
    );
  };

  const data = useMuridData({
    locationId: sel.locationId,
    firstMeetDate: sel.firstMeetDate,
    sessionName: sel.sessionName,
    secondMeetDate: sel.flexibleSchedules[1]?.date ?? '',
    secondSessionName: sel.flexibleSchedules[1]?.sessionName ?? '',
    packageId: sel.packageId,
    onError: setErrorMsg,
  });

  useEffect(() => {
    if (sel.locationId && !sel.areaId && data.locations.length > 0) {
      const matchedLoc = data.locations.find((l) => l.id === sel.locationId);
      if (matchedLoc?.areaId) sel.setAreaId(matchedLoc.areaId);
    }
  }, [sel.locationId, sel.areaId, data.locations, sel]);

  const currentAge = useMemo(() => calculateAge(bio.birthDate), [bio.birthDate]);
  const areaLocations = useMemo(
    () => data.locations.filter((loc) => !sel.areaId || loc.areaId === sel.areaId),
    [data.locations, sel.areaId],
  );

  const locationPackages = useMemo(() => {
    const byLoc = data.packages.filter((pkg) => (pkg.locationId ?? pkg.location?.id) === sel.locationId);
    if (!bio.birthDate) return byLoc;
    return byLoc.filter((pkg) => {
      const cat = (pkg.ageCategory ?? 'ALL').toUpperCase();
      if (cat === 'ANAK') return currentAge < 15;
      if (cat === 'DEWASA') return currentAge >= 15;
      return true;
    });
  }, [data.packages, sel.locationId, bio.birthDate, currentAge]);

  const selectedLocation = useMemo(() => data.locations.find((l) => l.id === sel.locationId), [data.locations, sel.locationId]);
  const selectedPackage = useMemo(() => data.packages.find((p) => p.id === sel.packageId), [data.packages, sel.packageId]);
  const selectedInstructor = useMemo(() => data.instructors.find((i) => i.instructorId === sel.instructorId), [data.instructors, sel.instructorId]);

  const isAtlitPackage = isAtlitType(selectedPackage?.type);
  const atlitCount = isAtlitPackage ? 2 : 0;

  useEffect(() => {
    if (!isAtlitPackage) return;
    if (sel.flexibleSchedules.length !== atlitCount) {
      sel.setFlexibleSchedules(
        Array.from({ length: atlitCount }, (_, idx) => sel.flexibleSchedules[idx] ?? { date: '', sessionName: '' }),
      );
    }
  }, [isAtlitPackage, atlitCount]);

  // Sinkronkan pertemuan ke-1 Atlit ke firstMeetDate & sessionName serta reset pelatih saat slot 2 berubah
  useEffect(() => {
    if (!isAtlitPackage) return;
    const first = sel.flexibleSchedules[0];
    if (first?.date && first.date !== sel.firstMeetDate) sel.onSelectFirstMeetDate(first.date);
    if (first?.sessionName && first.sessionName !== sel.sessionName) sel.setSessionName(first.sessionName);
  }, [isAtlitPackage, sel.flexibleSchedules]);

  useEffect(() => {
    if (!isAtlitPackage) return;
    sel.setInstructorId('');
  }, [isAtlitPackage, sel.flexibleSchedules[1]?.date, sel.flexibleSchedules[1]?.sessionName]);

  const isRenewal = currentUser?.role === 'STUDENT';
  const coursePrice = selectedPackage?.price ?? selectedLocation?.regularPrice ?? 0;
  const registrationFee = coursePrice > 0 && !isRenewal ? (selectedPackage?.registrationFee ?? 100000) : 0;
  const grandTotal = coursePrice + registrationFee;

  return {
    step, setStep, errorMsg, setErrorMsg, isSubmitting, setIsSubmitting,
    userEmail, ...bio, currentAge, ...sel,
    areas: data.areas, locations: data.locations, packages: data.packages,
    isLoadingData: data.isLoadingData, sessions: data.sessions,
    sessionLoading: data.sessionLoading, instructors: data.instructors,
    instructorLoading: data.instructorLoading, areaLocations, locationPackages,
    selectedLocation, selectedPackage, selectedInstructor, isAtlitPackage,
    isRenewal, coursePrice, registrationFee, grandTotal, persistDraft,
    clearDraft: () => clearDraft(MURID_DRAFT_KEY, userEmail),
  };
}

export type UseMuridFormReturn = ReturnType<typeof useMuridForm>;
