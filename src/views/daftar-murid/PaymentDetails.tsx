import React, { useEffect, useState } from 'react';
import { PaymentMethod } from '@/types';
import { request } from '@/lib/http';
import { mediaUrl } from '@/lib/utils';
import { AlertCircle, Check, Copy, CreditCard, QrCode } from 'lucide-react';

interface PaymentChannelItem {
  id: string;
  category: 'DIGITAL' | 'BANK_TRANSFER';
  name: string;
  accountNumber?: string | null;
  accountHolder?: string | null;
  qrImageUrl?: string | null;
  instructions?: string | null;
}

interface PaymentDetailsProps {
  method: PaymentMethod;
}

export const PaymentDetails: React.FC<PaymentDetailsProps> = ({ method }) => {
  const [channels, setChannels] = useState<PaymentChannelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    request<PaymentChannelItem[]>('/payment-methods', { method: 'GET', cache: 'no-store' })
      .then((res) => { if (active) setChannels(res.data ?? []); })
      .catch(() => { if (active) setChannels([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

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

  const targetCategory = method === 'QRIS' ? 'DIGITAL' : 'BANK_TRANSFER';
  const list = channels.filter((c) => c.category === targetCategory);

  if (list.length === 0) {
    return (
      <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200/80 text-xs text-amber-900">
        {method === 'QRIS'
          ? 'Media pembayaran Uang Digital / QRIS belum tersedia. Silakan pilih metode Transfer Bank atau Tunai di Kolam.'
          : 'Rekening Transfer Bank belum tersedia. Silakan pilih metode Uang Digital / QRIS atau Tunai di Kolam.'}
      </div>
    );
  }

  return (
    <div className="p-5 bg-white rounded-2xl border border-slate-200/80 space-y-3.5 dark:bg-slate-900 dark:border-slate-800">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
        {method === 'QRIS' ? <QrCode className="w-4 h-4 text-[#0077B6]" /> : <CreditCard className="w-4 h-4 text-[#0077B6]" />}
        <span>{method === 'QRIS' ? 'Pilihan Uang Digital / QRIS' : 'Rekening Tujuan Transfer Bank'}</span>
      </div>

      <div className="space-y-3">
        {list.map((ch) => {
          const qrSrc = ch.qrImageUrl ? mediaUrl(ch.qrImageUrl) : null;
          const isCopied = copiedId === ch.id;
          return (
            <div key={ch.id} className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-4 space-y-3 dark:bg-slate-800/60 dark:border-slate-700/60">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    {ch.name}
                  </span>
                  {ch.accountNumber && (
                    <p className="font-heading font-extrabold text-base sm:text-lg text-[#0077B6] tracking-wider tabular-nums mt-0.5">
                      {ch.accountNumber}
                    </p>
                  )}
                  {ch.accountHolder && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                      a.n. {ch.accountHolder}
                    </p>
                  )}
                </div>
                {ch.accountNumber && (
                  <button
                    type="button"
                    onClick={() => handleCopy(ch.id, ch.accountNumber!)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#E0FBFC] text-[#0077B6] rounded-lg hover:bg-[#00B4D8] hover:text-white transition-all shrink-0 cursor-pointer"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? 'Tersalin' : 'Salin'}</span>
                  </button>
                )}
              </div>

              {qrSrc && (
                <div className="flex justify-center">
                  <img
                    src={qrSrc}
                    alt={`QRIS ${ch.name}`}
                    className="w-52 h-52 object-contain rounded-xl bg-white p-2 border border-slate-200/80 shadow-xs"
                  />
                </div>
              )}

              {ch.instructions && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {ch.instructions}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
