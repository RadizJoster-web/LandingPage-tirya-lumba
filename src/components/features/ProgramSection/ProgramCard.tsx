'use client';

import React from 'react';
import { MapPin } from 'lucide-react';
import { formatRupiah, mediaUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import type { PoolCatalogGroup } from './ProgramDetailModal';

interface ProgramCardProps {
  pool: PoolCatalogGroup;
  onViewDetail: (pool: PoolCatalogGroup) => void;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({ pool, onViewDetail }) => {
  const cardImage = mediaUrl(pool.imageUrl) || '/hero-section-image.jpg';
  const hasPackages = pool.packages.length > 0;
  const minPrice = hasPackages
    ? Math.min(...pool.packages.map((p) => p.price))
    : null;

  return (
    <article className="group flex h-full flex-col justify-between rounded-xl sm:rounded-2xl bg-white p-2.5 sm:p-4 border border-slate-200/80 shadow-xs hover:border-[#00B4D8] hover:shadow-md transition-all duration-300 dark:bg-slate-900 dark:border-slate-800">
      <div>
        <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-lg sm:rounded-xl overflow-hidden bg-slate-100 mb-2.5 sm:mb-3.5">
          <img
            src={cardImage}
            alt={pool.poolName}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <span
            className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold shadow-2xs backdrop-blur-xs ${
              hasPackages
                ? 'bg-white/95 text-emerald-700'
                : 'bg-white/95 text-slate-500'
            }`}
          >
            {hasPackages ? 'Tersedia' : 'Segera'}
          </span>
        </div>

        <div className="space-y-1">
          {pool.areaName && (
            <p className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400 max-w-full">
              <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0077B6] shrink-0" aria-hidden="true" />
              <span className="truncate">{pool.areaName}</span>
            </p>
          )}
          <h3 className="font-heading text-xs sm:text-base font-bold text-[#1D3557] group-hover:text-[#0077B6] transition-colors duration-200 line-clamp-2 leading-snug text-balance dark:text-slate-100">
            {pool.poolName}
          </h3>
          {minPrice !== null && (
            <p className="pt-0.5 text-[11px] sm:text-sm font-extrabold text-[#0077B6] tabular-nums">
              Mulai {formatRupiah(minPrice)}
            </p>
          )}
        </div>
      </div>

      <footer className="pt-2.5 sm:pt-3.5 mt-2.5 sm:mt-3.5 border-t border-slate-100 dark:border-slate-800">
        <Button
          type="button"
          variant="primary"
          size="sm"
          isFullRounded={false}
          onClick={() => onViewDetail(pool)}
          className="w-full min-h-9 sm:min-h-10 text-xs sm:text-sm font-semibold px-2.5"
        >
          Lihat Detail
        </Button>
      </footer>
    </article>
  );
};

export default ProgramCard;
