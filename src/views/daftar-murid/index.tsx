'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { canAccessRegistration } from '@/lib/auth/registrationAccess';
import { MuridWizardLayout } from './MuridWizardLayout';
import { MuridFormSteps } from './MuridFormSteps';
import { useMuridForm, MURID_DRAFT_KEY } from './useMuridForm';
import { useMuridSubmit } from './lib/useMuridSubmit';
import { loadDraft } from '@/lib/draftStorage';

export default function DaftarMuridParent() {
  const router = useRouter();
  const {
    user,
    registration,
    isLoading: authLoading,
    isRegistrationLoading,
    persistRegistration,
    refreshRegistration,
  } = useAuth();
  const allowed = canAccessRegistration(user, registration);

  const studentSnapshot =
    registration?.kind === 'student' ? registration : null;

  const [photoUrl, setPhotoUrl] = useState(
    studentSnapshot?.profilePictureUrl ?? user?.profilePictureUrl ?? '',
  );
  const [paymentProofUrl, setPaymentProofUrl] = useState('');

  const form = useMuridForm(user?.email ?? '', studentSnapshot, user);

  const { handleNextStep1, handleNextStep2, handleSubmit } = useMuridSubmit({
    form,
    photoUrl,
    setPhotoUrl,
    paymentProofUrl,
    setPaymentProofUrl,
    persistRegistration,
    refreshRegistration,
  });

  useEffect(() => {
    if (authLoading || isRegistrationLoading) return;
    if (!user) {
      router.push('/login');
      return;
    }
    if (!allowed) router.replace('/profile');
  }, [user, authLoading, isRegistrationLoading, allowed, router]);

  useEffect(() => {
    if (!user?.email) return;
    const d = loadDraft<{ photoUrl?: string; paymentProofUrl?: string }>(MURID_DRAFT_KEY, user.email);
    if (d?.photoUrl && !photoUrl) setPhotoUrl(d.photoUrl);
    if (d?.paymentProofUrl && !paymentProofUrl) setPaymentProofUrl(d.paymentProofUrl);
  }, [user?.email]);

  useEffect(() => {
    if (studentSnapshot?.profilePictureUrl && !photoUrl) {
      setPhotoUrl(studentSnapshot.profilePictureUrl);
    }
  }, [studentSnapshot, photoUrl]);

  if (authLoading || isRegistrationLoading || !user || !allowed) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#00B4D8] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <MuridWizardLayout step={form.step} errorMsg={form.errorMsg}>
      <MuridFormSteps
        form={form}
        areas={form.areas}
        sessions={form.sessions}
        sessionLoading={form.sessionLoading}
        instructors={form.instructors}
        instructorLoading={form.instructorLoading}
        isLoadingData={form.isLoadingData}
        savedPhotoUrl={photoUrl}
        savedPaymentProofUrl={paymentProofUrl}
        onNextStep1={handleNextStep1}
        onNextStep2={handleNextStep2}
        onSubmit={handleSubmit}
      />
    </MuridWizardLayout>
  );
}
