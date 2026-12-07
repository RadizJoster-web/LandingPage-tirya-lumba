'use client';

import React from 'react';
import { MapPin } from 'lucide-react';
import { mediaUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import type { PoolCatalogGroup } from './ProgramDetailModal';

interface ProgramCardProps {
  pool: PoolCatalogGroup;
  onViewDetail: (pool: PoolCatalogGroup) => void;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({ pool, onViewDetail }) => {
  const cardImage = mediaUrl(pool.imageUrl) || '/hero-section-image.jpg';
  const statusText = pool.packages.length > 0 ? 'Tersedia' : 'Segera Hadir';

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs hover:border-[#00B4D8] hover:shadow-md transition-all duration-300 dark:bg-slate-900 dark:border-slate-800">
      <div>
        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 mb-4">
          <img
            src={cardImage}
            alt={pool.poolName}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-emerald-700 shadow-2xs backdrop-blur-xs">
              {statusText}
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          {pool.areaName && (
            <p className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-[#0077B6] shrink-0" />
              <span className="truncate">{pool.areaName}</span>
            </p>
          )}
          <h3 className="font-heading text-lg font-bold text-[#1D3557] group-hover:text-[#0077B6] transition-colors duration-200 line-clamp-2 dark:text-slate-100">
            {pool.poolName}
          </h3>
        </div>
      </div>

      <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
        <Button
          type="button"
          variant="primary"
          size="sm"
          isFullRounded={false}
          onClick={() => onViewDetail(pool)}
          className="w-full font-semibold"
        >
          Lihat Detail
        </Button>
      </div>
    </article>
  );
};

export default ProgramCard;
