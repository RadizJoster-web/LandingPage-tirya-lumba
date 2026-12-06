'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { canAccessRegistration } from '@/lib/auth/registrationAccess';
import { request } from '@/lib/http';
import { Location } from '@/types';
import { PortalHeader } from './PortalHeader';
import { MuridPortalCard } from './MuridPortalCard';
import { GuruPortalCard } from './GuruPortalCard';

export default function DaftarPortalParent() {
  const router = useRouter();
  const { user, registration, isLoading: authLoading, isRegistrationLoading } = useAuth();
  const [checking, setChecking] = useState(true);
  const [hasOpenCoachPools, setHasOpenCoachPools] = useState(true);
  const allowed = canAccessRegistration(user, registration);

  useEffect(() => {
    if (authLoading || isRegistrationLoading) return;
    if (!user) {
      router.push('/login');
      return;
    }
    if (!allowed) {
      router.replace('/profile');
    }
  }, [user, authLoading, isRegistrationLoading, allowed, router]);

  useEffect(() => {
    if (authLoading || isRegistrationLoading || !user || !allowed) return;
    let active = true;
    request<Location[]>('/locations', { method: 'GET', revalidate: 0 })
      .then((res) => {
        if (!active) return;
        const locs = res.data ?? [];
        const open = locs.some((l) => l.isCoachRegistrationOpen !== false);
        if (!open) {
          router.replace('/daftar/murid');
        } else {
          setHasOpenCoachPools(true);
          setChecking(false);
        }
      })
      .catch(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [authLoading, isRegistrationLoading, user, allowed, router]);

  if (authLoading || isRegistrationLoading || !user || !allowed || checking) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-[#00B4D8] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F9FA] dark:bg-slate-950">
      <div className="max-w-4xl mx-auto">
        <PortalHeader />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <MuridPortalCard />
          {hasOpenCoachPools && <GuruPortalCard />}
        </div>
      </div>
    </div>
  );
}
