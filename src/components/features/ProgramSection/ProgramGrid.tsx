'use client';

import React, { useState } from 'react';
import { ProgramCard } from './ProgramCard';
import { ProgramDetailModal, type PoolCatalogGroup } from './ProgramDetailModal';

interface ProgramGridProps {
  pools: PoolCatalogGroup[];
}

export const ProgramGrid: React.FC<ProgramGridProps> = ({ pools }) => {
  const [selectedPool, setSelectedPool] = useState<PoolCatalogGroup | null>(null);

  if (pools.length === 0) {
    return (
      <div className="p-8 bg-white rounded-2xl border border-slate-200 text-sm text-slate-500 text-center dark:bg-slate-900 dark:border-slate-800">
        Belum ada paket kelas renang yang tersedia saat ini.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
        {pools.map((pool) => (
          <ProgramCard
            key={pool.key}
            pool={pool}
            onViewDetail={setSelectedPool}
          />
        ))}
      </div>

      <ProgramDetailModal
        pool={selectedPool}
        onClose={() => setSelectedPool(null)}
      />
    </>
  );
};
