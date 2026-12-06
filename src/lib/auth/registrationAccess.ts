import { AuthUser, RegistrationSnapshot } from '@/types';

/**
 * Rute pendaftaran (/daftar, /daftar/murid, /daftar/guru) hanya boleh dimasuki jika:
 * 1. User belum pernah mendaftar (!registration), atau
 * 2. Pendaftaran sebelumnya ditolak (REJECTED), atau
 * 3. Murid yang sesi pertemuannya sudah habis (activeSessions <= 0) untuk daftar ulang.
 */
export function canAccessRegistration(
  user: AuthUser | null,
  registration: RegistrationSnapshot | null,
): boolean {
  if (!user) return false;
  if (user.role === 'INSTRUCTOR' || user.role === 'ADMIN' || user.role === 'POOL_MANAGER') {
    return false;
  }
  if (!registration) return true;
  if (registration.status === 'REJECTED') return true;
  if (registration.status === 'PENDING') return false;
  if (registration.kind === 'student') {
    return (registration.activeSessions ?? 0) <= 0;
  }
  return false;
}
