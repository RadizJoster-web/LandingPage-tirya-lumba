import React from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface RejectionNoticeBannerProps {
  reason?: string | null;
  retryHref: string;
}

export const RejectionNoticeBanner: React.FC<RejectionNoticeBannerProps> = ({
  reason,
  retryHref,
}) => (
  <div
    role="alert"
    className="rounded-2xl border border-rose-200 bg-rose-50/90 p-5 sm:p-6 shadow-xs space-y-3 dark:bg-rose-950/30 dark:border-rose-900/60"
  >
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 dark:bg-rose-900/50 dark:text-rose-300">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <div className="space-y-1 flex-1">
        <h2 className="font-heading font-bold text-base text-rose-900 dark:text-rose-200">
          Pendaftaran Anda Ditolak
        </h2>
        <p className="text-xs sm:text-sm text-rose-800/90 dark:text-rose-200/90 leading-relaxed">
          <strong className="font-semibold">Alasan Penolakan:</strong>{' '}
          {reason?.trim() || 'Data atau berkas pendaftaran belum memenuhi persyaratan. Silakan perbaiki dan daftar ulang.'}
        </p>
      </div>
    </div>

    <div className="pt-1 flex justify-end">
      <Link href={retryHref}>
        <Button variant="primary" size="sm" isFullRounded={false} className="inline-flex items-center gap-2">
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Perbaiki &amp; Daftar Ulang</span>
        </Button>
      </Link>
    </div>
  </div>
);
