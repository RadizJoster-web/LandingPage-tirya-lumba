import { useState } from 'react';
import { PaymentMethod } from '@/types';

export function useClassSelectionState(setErrorMsg: (msg: string) => void) {
  // Step 2
  const [classType, setClassType] = useState('');
  const [areaId, setAreaId] = useState('');
  const [locationId, setLocationId] = useState('');
  const [isCustomLocation, setIsCustomLocation] = useState(false);
  const [customLocationName, setCustomLocationName] = useState('');
  const [packageId, setPackageId] = useState('');
  const [firstMeetDate, setFirstMeetDate] = useState('');
  const [sessionName, setSessionName] = useState('');
  const [instructorId, setInstructorId] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  // Step 3
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Transfer Bank');
  const [paymentProofFile, setPaymentProofFile] = useState<File | null>(null);

  const onSelectClassType = (type: string) => {
    setClassType(type);
    const isPrivat = type.toLowerCase().includes('privat');
    if (!isPrivat) {
      setIsCustomLocation(false);
      setCustomLocationName('');
    }
    setLocationId('');
    setPackageId('');
    setSessionName('');
    setInstructorId('');
  };

  const onSelectArea = (id: string) => {
    setAreaId(id);
    setLocationId('');
    setIsCustomLocation(false);
    setCustomLocationName('');
    setPackageId('');
    setSessionName('');
    setInstructorId('');
  };

  const onSelectLocation = (id: string) => {
    setLocationId(id);
    if (id) {
      setIsCustomLocation(false);
      setCustomLocationName('');
    }
    setPackageId('');
    setSessionName('');
    setInstructorId('');
  };

  const onToggleCustomLocation = (enabled: boolean) => {
    setIsCustomLocation(enabled);
    setLocationId('');
    if (!enabled) setCustomLocationName('');
    setPackageId('');
    setSessionName('');
    setInstructorId('');
  };

  const onSelectFirstMeetDate = (val: string) => {
    if (!val) {
      setFirstMeetDate('');
      setSessionName('');
      setInstructorId('');
      return;
    }

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;

    if (val < todayStr) {
      setErrorMsg('Tanggal rencana pertemuan pertama tidak boleh sebelum hari ini.');
      setFirstMeetDate('');
      setSessionName('');
      setInstructorId('');
      return;
    }

    setErrorMsg('');
    setFirstMeetDate(val);
    setSessionName('');
    setInstructorId('');
  };

  return {
    classType,
    setClassType,
    onSelectClassType,
    areaId,
    setAreaId,
    onSelectArea,
    locationId,
    setLocationId,
    onSelectLocation,
    isCustomLocation,
    setIsCustomLocation,
    onToggleCustomLocation,
    customLocationName,
    setCustomLocationName,
    packageId,
    setPackageId,
    firstMeetDate,
    setFirstMeetDate: onSelectFirstMeetDate,
    onSelectFirstMeetDate,
    sessionName,
    setSessionName,
    instructorId,
    setInstructorId,
    photoFile,
    setPhotoFile,
    paymentMethod,
    setPaymentMethod,
    paymentProofFile,
    setPaymentProofFile,
  };
}
