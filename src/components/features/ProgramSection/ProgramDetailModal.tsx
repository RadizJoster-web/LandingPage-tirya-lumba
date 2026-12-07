'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Ticket } from 'lucide-react';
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
    <Modal isOpen={Boolean(pool)} onClose={onClose} closeOnBackdrop={false} className="max-w-2xl p-5 sm:p-6">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-4 pr-6">
          <img
            src={img}
            alt={pool.poolName}
            className="h-28 sm:h-24 w-full sm:w-36 rounded-xl object-cover bg-slate-100 shrink-0"
          />
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                Tersedia · {pool.packages.length} Paket
              </span>
              {pool.category && (
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {pool.category}
                </span>
              )}
            </div>
            <h3 className="font-heading text-xl font-bold text-[#1D3557] dark:text-slate-100">
              {pool.poolName}
            </h3>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              {pool.areaName && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#0077B6]" />
                  {pool.areaName}
                </span>
              )}
              {pool.mapUrl && (
                <a
                  href={pool.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0077B6] hover:underline"
                >
                  <span>Buka Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {pool.ticketInfo && (
          <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 text-xs text-slate-600 dark:bg-slate-800/50 dark:border-slate-700 dark:text-slate-300">
            <Ticket className="w-4 h-4 text-[#0077B6] shrink-0 mt-0.5" />
            <div>
              <span className="block font-semibold text-[#1D3557] dark:text-slate-100 mb-0.5">
                Info Tiket Masuk &amp; Fasilitas Kolam
              </span>
              <p className="leading-relaxed">{pool.ticketInfo}</p>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <h4 className="font-heading text-sm font-bold text-[#1D3557] dark:text-slate-200">
            Pilihan Paket &amp; Rincian Tarif
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pool.packages.map((pkg) => {
              const regFee = pkg.registrationFee ?? 100000;
              return (
                <div
                  key={pkg.id}
                  className="rounded-xl border border-slate-200/90 bg-white p-4 space-y-2.5 dark:bg-slate-900 dark:border-slate-800"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badgeTone(pkg.type)}`}>
                      {pkg.type || 'Reguler'}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {ageLabel(pkg.ageCategory)}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-[#1D3557] dark:bg-slate-800 dark:text-slate-200">
                      {pkg.sessionCount ?? 4} Sesi
                    </span>
                  </div>

                  <div className="pt-1 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs text-slate-500">Biaya Kursus</span>
                      <span className="font-heading text-base font-extrabold text-[#1D3557] tabular-nums dark:text-slate-100">
                        {formatRupiah(pkg.price)}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="text-slate-500">Daftar Murid Baru</span>
                      <span className="font-semibold text-[#0077B6] tabular-nums">
                        {regFee > 0 ? formatRupiah(regFee) : 'Gratis'}
                      </span>
                    </div>
                  </div>

                  {pkg.description && (
                    <p className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                      {pkg.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-4 border-t border-slate-100 dark:border-slate-800">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>Tutup</Button>
          <Link href="/daftar/murid" prefetch={false} onClick={onClose}>
            <Button type="button" variant="primary" size="sm">Daftar Sekarang</Button>
          </Link>
        </div>
      </div>
    </Modal>
  );
};
