import React, { useState } from 'react';
import { mediaUrl } from '@/lib/utils';
import { Check, Copy } from 'lucide-react';

export interface PaymentChannelItem {
  id: string;
  category: 'DIGITAL' | 'BANK_TRANSFER';
  name: string;
  accountNumber?: string | null;
  accountHolder?: string | null;
  qrImageUrl?: string | null;
  instructions?: string | null;
}

export const PaymentChannelCard: React.FC<{ channel: PaymentChannelItem }> = ({ channel }) => {
  const [copied, setCopied] = useState(false);
  const qrSrc = channel.qrImageUrl ? mediaUrl(channel.qrImageUrl) : null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-4 space-y-3 dark:bg-slate-800/60 dark:border-slate-700/60">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
            {channel.name}
          </span>
          {channel.accountNumber && (
            <p className="font-heading font-extrabold text-base sm:text-lg text-[#0077B6] tracking-wider tabular-nums mt-0.5">
              {channel.accountNumber}
            </p>
          )}
          {channel.accountHolder && (
            <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
              a.n. {channel.accountHolder}
            </p>
          )}
        </div>
        {channel.accountNumber && (
          <button
            type="button"
            onClick={() => handleCopy(channel.accountNumber!)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#E0FBFC] text-[#0077B6] rounded-lg hover:bg-[#00B4D8] hover:text-white transition-all shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Tersalin' : 'Salin'}</span>
          </button>
        )}
      </div>
      {qrSrc && (
        <div className="flex justify-center">
          <img src={qrSrc} alt={`QRIS ${channel.name}`} className="w-52 h-52 object-contain rounded-xl bg-white p-2 border border-slate-200/80 shadow-xs" />
        </div>
      )}
      {channel.instructions && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{channel.instructions}</p>
      )}
    </div>
  );
};
