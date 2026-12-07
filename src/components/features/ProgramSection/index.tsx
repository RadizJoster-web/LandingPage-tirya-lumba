import React from 'react';
import { ProgramCatalogItem } from '@/types';
import { ProgramHeader } from './ProgramHeader';
import { ProgramGrid } from './ProgramGrid';
import { ProgramPagination } from './ProgramPagination';
import type { PoolCatalogGroup } from './ProgramDetailModal';

interface ProgramSectionProps {
  programs: ProgramCatalogItem[];
  currentPage: number;
  perPage: number;
}

const TYPE_ORDER: Record<string, number> = {
  Reguler: 1,
  Privat: 2,
  Atlit: 3,
  Ektrakurikuler: 4,
};

const AGE_ORDER: Record<string, number> = { ALL: 1, ANAK: 2, DEWASA: 3 };

function groupProgramsByPool(programs: ProgramCatalogItem[]): PoolCatalogGroup[] {
  const map = new Map<string, PoolCatalogGroup>();
  for (const item of programs) {
    const key = item.locationId || item.poolName.toLowerCase();
    const existing = map.get(key);
    if (existing) {
      existing.packages.push(item);
    } else {
      map.set(key, {
        key,
        poolName: item.poolName,
        areaName: item.areaName,
        category: item.category,
        imageUrl: item.imageUrl ?? null,
        mapUrl: item.mapUrl,
        ticketInfo: item.ticketInfo ?? null,
        packages: [item],
      });
    }
  }

  return Array.from(map.values())
    .map((group) => ({
      ...group,
      packages: [...group.packages].sort((a, b) => {
        const tDiff = (TYPE_ORDER[a.type ?? ''] ?? 9) - (TYPE_ORDER[b.type ?? ''] ?? 9);
        if (tDiff !== 0) return tDiff;
        return (AGE_ORDER[a.ageCategory ?? 'ALL'] ?? 9) - (AGE_ORDER[b.ageCategory ?? 'ALL'] ?? 9);
      }),
    }))
    .sort((a, b) => a.poolName.localeCompare(b.poolName, 'id'));
}

export const ProgramSection: React.FC<ProgramSectionProps> = ({
  programs,
  currentPage,
  perPage,
}) => {
  const pools = groupProgramsByPool(programs);
  const totalPages = Math.max(1, Math.ceil(pools.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const start = (safePage - 1) * perPage;
  const visible = pools.slice(start, start + perPage);

  return (
    <section id="program" className="py-20 lg:py-28 bg-[#F8F9FA] scroll-mt-20 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProgramHeader totalRegulerCount={pools.length} />
        <ProgramGrid pools={visible} />
        <ProgramPagination totalPages={totalPages} safePage={safePage} />
      </div>
    </section>
  );
};

export default ProgramSection;
