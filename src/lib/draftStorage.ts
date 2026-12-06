const DRAFT_PREFIX = 'tl_draft_';
const DRAFT_TTL_MS = 24 * 60 * 60 * 1000;

interface DraftEnvelope<T> {
  owner: string;
  expiresAt: number;
  data: T;
}

const normalizeOwner = (owner?: string | null): string => (owner ?? '').trim().toLowerCase();
const scopedKey = (baseKey: string, owner: string): string => `${baseKey}:${owner}`;

export function saveDraft<T>(baseKey: string, data: T, owner?: string | null): void {
  try {
    if (typeof window === 'undefined') return;
    const normalized = normalizeOwner(owner);
    window.localStorage.removeItem(baseKey);
    if (!normalized) return;
    const envelope: DraftEnvelope<T> = {
      owner: normalized,
      expiresAt: Date.now() + DRAFT_TTL_MS,
      data,
    };
    window.localStorage.setItem(scopedKey(baseKey, normalized), JSON.stringify(envelope));
  } catch {
    // Abaikan jika private mode / localStorage dibatasi
  }
}

export function loadDraft<T>(baseKey: string, owner?: string | null): T | null {
  try {
    if (typeof window === 'undefined') return null;
    window.localStorage.removeItem(baseKey);
    const normalized = normalizeOwner(owner);
    if (!normalized) return null;
    const key = scopedKey(baseKey, normalized);
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DraftEnvelope<T>>;
    if (
      parsed.owner !== normalized ||
      typeof parsed.expiresAt !== 'number' ||
      parsed.expiresAt <= Date.now() ||
      !parsed.data
    ) {
      window.localStorage.removeItem(key);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

export function clearDraft(baseKey: string, owner?: string | null): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(baseKey);
    const normalized = normalizeOwner(owner);
    if (normalized) window.localStorage.removeItem(scopedKey(baseKey, normalized));
  } catch {
    // Abaikan
  }
}

export function clearAllDrafts(): void {
  try {
    if (typeof window === 'undefined') return;
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(DRAFT_PREFIX)) keysToRemove.push(k);
    }
    keysToRemove.forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // Abaikan
  }
}
