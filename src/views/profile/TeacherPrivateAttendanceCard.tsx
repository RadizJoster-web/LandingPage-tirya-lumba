'use client';

import React, { useEffect, useState } from 'react';
import { request, toErrorMessage } from '@/lib/http';
import {
  TeacherPrivateAttendanceRow,
  type PrivateStudentItem,
} from './TeacherPrivateAttendanceRow';

export const TeacherPrivateAttendanceCard: React.FC = () => {
  const [items, setItems] = useState<PrivateStudentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [proofUrls, setProofUrls] = useState<Record<string, string>>({});
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const loadList = async () => {
    try {
      const res = await request<PrivateStudentItem[]>('/attendances/instructor-private', {
        method: 'GET',
        cache: 'no-store',
      });
      setItems(res.data ?? []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadList();
  }, []);

  const handleUpload = async (studentUserId: string, file?: File | null) => {
    if (!file) return;
    if (file.size > 4.5 * 1024 * 1024) {
      setFeedback({ type: 'err', text: 'Ukuran foto maksimal 4.5 MB.' });
      return;
    }
    setFeedback(null);
    setUploadingId(studentUserId);
    try {
      const fd = new FormData();
      fd.append('proof', file);
      const res = await request<{ proofImageUrl?: string }>('/upload-file/attendance/proof', {
        method: 'POST',
        body: fd,
      });
      if (res.data?.proofImageUrl) {
        setProofUrls((prev) => ({ ...prev, [studentUserId]: res.data!.proofImageUrl! }));
      }
    } catch (err) {
      setFeedback({ type: 'err', text: toErrorMessage(err) });
    } finally {
      setUploadingId(null);
    }
  };

  const handleSubmit = async (item: PrivateStudentItem) => {
    const proofImageUrl = proofUrls[item.studentUserId];
    if (!proofImageUrl) {
      setFeedback({ type: 'err', text: 'Unggah foto lokasi apartemen terlebih dahulu.' });
      return;
    }
    setFeedback(null);
    setSubmittingId(item.studentUserId);
    try {
      await request('/attendances/instructor-submit', {
        method: 'POST',
        body: { studentUserId: item.studentUserId, proofImageUrl, status: 'Hadir' },
      });
      setFeedback({ type: 'ok', text: `Kehadiran ${item.studentName} berhasil dikonfirmasi.` });
      await loadList();
    } catch (err) {
      setFeedback({ type: 'err', text: toErrorMessage(err) });
    } finally {
      setSubmittingId(null);
    }
  };

  if (loading || items.length === 0) return null;

  return (
    <section className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs dark:bg-slate-900 dark:border-slate-800 space-y-4">
      <div>
        <h2 className="font-heading text-base font-bold text-[#1D3557] dark:text-slate-100">
          Absensi Murid Privat (Lokasi Apartemen)
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Unggah foto lokasi apartemen lalu konfirmasi kehadiran murid privat Anda.
        </p>
      </div>

      {feedback && (
        <div
          className={`rounded-xl px-3.5 py-2.5 text-xs font-medium ${
            feedback.type === 'ok'
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              : 'bg-rose-50 text-rose-700 border border-rose-200'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="space-y-3">
        {items.map((item) => (
          <TeacherPrivateAttendanceRow
            key={item.registrationId}
            item={item}
            uploadedUrl={proofUrls[item.studentUserId]}
            isUploading={uploadingId === item.studentUserId}
            isSubmitting={submittingId === item.studentUserId}
            onUpload={(file) => void handleUpload(item.studentUserId, file)}
            onSubmit={() => void handleSubmit(item)}
          />
        ))}
      </div>
    </section>
  );
};
