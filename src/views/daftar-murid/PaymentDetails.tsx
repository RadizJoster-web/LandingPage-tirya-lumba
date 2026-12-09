import React, { useEffect, useState } from 'react';
import { PaymentMethod } from '@/types';
import { request } from '@/lib/http';
import { AlertCircle, CreditCard, QrCode } from 'lucide-react';
import { PaymentChannelCard, PaymentChannelItem } from './PaymentChannelCard';

interface PaymentDetailsProps {
  method: PaymentMethod;
  selectedChannelId: string;
  onSelectChannel: (id: string, name: string) => void;
}

export const PaymentDetails: React.FC<PaymentDetailsProps> = ({
  method,
  selectedChannelId,
  onSelectChannel,
}) => {
  const [channels, setChannels] = useState<PaymentChannelItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    request<PaymentChannelItem[]>('/payment-methods', { method: 'GET', cache: 'no-store' })
      .then((res) => { if (active) setChannels(res.data ?? []); })
      .catch(() => { if (active) setChannels([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const targetCategory = method === 'QRIS' ? 'DIGITAL' : 'BANK_TRANSFER';
  const list = method === 'Cash' ? [] : channels.filter((c) => c.category === targetCategory);

  useEffect(() => {
    if (!loading && method !== 'Cash' && list.length === 1 && selectedChannelId !== list[0].id) {
      onSelectChannel(list[0].id, list[0].name);
    }
  }, [loading, method, list, selectedChannelId, onSelectChannel]);

  if (method === 'Cash') {
    return (
      <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200/80 text-xs text-amber-900 space-y-2">
        <div className="flex items-center gap-2 font-bold text-amber-950">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>Instruksi Pembayaran Tunai di Lokasi Kolam</span>
        </div>
        <p className="leading-relaxed text-amber-900/90 pl-6">
          Pembayaran tunai diserahkan langsung kepada petugas pengelola kolam renang mitra. Anda <strong>wajib mengunggah foto serah terima uang</strong> bersama pengelola sebagai bukti verifikasi pendaftaran.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-5 bg-white rounded-2xl border border-slate-200/80 text-xs text-slate-500 flex items-center gap-2.5 dark:bg-slate-900 dark:border-slate-800">
        <span className="w-4 h-4 border-2 border-[#00B4D8] border-t-transparent rounded-full animate-spin" />
        <span>Memuat detail media pembayaran...</span>
      </div>
    );
  }

  if (list.length === 0) {
    return (
      <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200/80 text-xs text-amber-900">
        {method === 'QRIS'
          ? 'Media pembayaran Uang Digital / QRIS belum tersedia. Silakan pilih metode Transfer Bank atau Tunai di Kolam.'
          : 'Rekening Transfer Bank belum tersedia. Silakan pilih metode Uang Digital / QRIS atau Tunai di Kolam.'}
      </div>
    );
  }

  const selected = list.find((ch) => ch.id === selectedChannelId);

  return (
    <div className="p-5 bg-white rounded-2xl border border-slate-200/80 space-y-3.5 dark:bg-slate-900 dark:border-slate-800">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
        {method === 'QRIS' ? <QrCode className="w-4 h-4 text-[#0077B6]" /> : <CreditCard className="w-4 h-4 text-[#0077B6]" />}
        <span>{method === 'QRIS' ? 'Pilih Media Uang Digital / QRIS' : 'Pilih Bank Tujuan Transfer'}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {list.map((ch) => {
          const active = ch.id === selectedChannelId;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChannel(ch.id, ch.name)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                active
                  ? 'border-[#0077B6] bg-[#E0FBFC] text-[#0077B6] shadow-xs dark:bg-[#0077B6]/20 dark:text-[#00B4D8]'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#00B4D8] dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              {ch.name}
            </button>
          );
        })}
      </div>

      {!selected ? (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Pilih salah satu {method === 'QRIS' ? 'media pembayaran' : 'bank tujuan'} di atas untuk menampilkan detail pembayaran.
        </p>
      ) : (
        <PaymentChannelCard channel={selected} />
      )}
    </div>
  );
};
