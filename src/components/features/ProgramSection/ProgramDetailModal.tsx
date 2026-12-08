'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Ticket, X } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { ProgramCatalogItem } from '@/types';
import { formatRupiah, mediaUrl } from '@/lib/utils';

export interface PoolCatalogGroup {
  key: string;
  poolName: string;
  areaName: string | null;
  category: string | null;
  imageUrl: string | null;
  mapUrl: string | null;
  ticketInfo: string | null;
  packages: ProgramCatalogItem[];
}

interface ProgramDetailModalProps {
  pool: PoolCatalogGroup | null;
  onClose: () => void;
}

const ageLabel = (cat?: string) =>
  cat === 'ANAK' ? 'Anak (< 15 thn)' : cat === 'DEWASA' ? 'Dewasa (≥ 15 thn)' : 'Semua Usia';

const badgeTone = (type?: string) => {
  if (type === 'Privat') return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300';
  if (type === 'Atlit') return 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300';
  if (type === 'Ektrakurikuler') return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300';
  return 'bg-[#E0FBFC] text-[#0077B6] dark:bg-sky-950/60 dark:text-sky-300';
};

export const ProgramDetailModal: React.FC<ProgramDetailModalProps> = ({ pool, onClose }) => {
  if (!pool) return null;
  const img = mediaUrl(pool.imageUrl) || '/hero-section-image.jpg';

  return (
    <Modal
      isOpen={Boolean(pool)}
      onClose={onClose}
      closeOnBackdrop={false}
      hideCloseButton
      className="max-w-2xl p-0 sm:p-0 overflow-hidden flex flex-col"
    >
      {/* Bar Tutup Terpisah di Atas — Tidak Sejajar/Bertumpuk dengan Konten Utama */}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-100 bg-white/95 backdrop-blur-md px-4 py-3 sm:px-6 dark:bg-slate-900/95 dark:border-slate-800">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Detail Kolam &amp; Tarif Paket
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail paket"
          className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#1D3557] transition-colors cursor-pointer dark:bg-slate-800 dark:text-slate-300"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Konten Utama Modal */}
      <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-5">
        {/* Hero Gambar Kolam sebagai Focal Point Pertama */}
        <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-slate-100">
          <img
            src={img}
            alt={pool.poolName}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 shadow-2xs">
              Tersedia · {pool.packages.length} Paket
            </span>
            {pool.category && (
              <span className="rounded-full bg-slate-900/75 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
                {pool.category}
              </span>
            )}
          </div>
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-2 text-white">
            <div className="min-w-0">
              {pool.areaName && (
                <p className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-200">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{pool.areaName}</span>
                </p>
              )}
              <h3 className="font-heading text-lg sm:text-xl font-extrabold leading-snug text-balance">
                {pool.poolName}
              </h3>
            </div>
            {pool.mapUrl && (
              <a
                href={pool.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#0077B6] hover:bg-white transition-colors shrink-0"
              >
                <span>Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Kartu Harga Paket — Harga sebagai Focal Point Kedua */}
        <div className="space-y-3">
          <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Pilihan Paket Kursus
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pool.packages.map((pkg) => {
              const regFee = pkg.registrationFee ?? 100000;
              return (
                <div
                  key={pkg.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 shadow-2xs dark:bg-slate-900 dark:border-slate-800"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badgeTone(pkg.type)}`}>
                      {pkg.type || 'Reguler'}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {ageLabel(pkg.ageCategory)}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-heading text-2xl font-extrabold text-[#0077B6] tabular-nums tracking-tight">
                        {formatRupiah(pkg.price)}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {/(atlit|prestasi)/i.test(pkg.type || '')
                          ? '/ bulan'
                          : `/ ${pkg.sessionCount ?? 4} sesi`}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      Daftar murid baru:{' '}
                      <strong className="text-[#1D3557] dark:text-slate-200">
                        {regFee > 0 ? formatRupiah(regFee) : 'Gratis'}
                      </strong>
                    </p>
                  </div>

                  {pkg.description && (
                    <p className="pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {pkg.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Info Tiket Masuk & Fasilitas */}
        {pool.ticketInfo && (
          <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 text-xs text-slate-600 dark:bg-slate-800/50 dark:border-slate-700 dark:text-slate-300">
            <Ticket className="w-4 h-4 text-[#0077B6] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="block font-semibold text-[#1D3557] dark:text-slate-100 mb-0.5">
                Info Tiket Masuk &amp; Fasilitas Kolam
              </span>
              <p className="leading-relaxed">{pool.ticketInfo}</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Aksi Sticky di Bawah */}
      <div className="sticky bottom-0 z-10 flex items-center justify-end gap-2.5 border-t border-slate-100 bg-white/95 backdrop-blur-md px-4 py-3 sm:px-6 dark:bg-slate-900/95 dark:border-slate-800">
        <Button type="button" variant="outline" size="sm" onClick={onClose} className="min-h-10 px-4">
          Tutup
        </Button>
        <Link href="/daftar/murid" prefetch={false} onClick={onClose} className="flex-1 sm:flex-initial">
          <Button type="button" variant="primary" size="sm" className="w-full min-h-10 px-5 font-semibold">
            Daftar Sekarang
          </Button>
        </Link>
      </div>
    </Modal>
  );
};
