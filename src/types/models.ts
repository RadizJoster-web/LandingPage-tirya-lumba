export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data: T;
}

export type Role = 'USER' | 'STUDENT' | 'INSTRUCTOR' | 'POOL_MANAGER' | 'ADMIN';

export interface AuthUser {
  userId: string;
  email: string;
  role: Role;
  fullName?: string;
  phone?: string;
  profilePictureUrl?: string;
}

export interface UserSummary {
  userId: string;
  email: string;
  role: Role;
  fullName: string;
  profilePictureUrl?: string | null;
}

export interface LoginResult {
  token: string;
  user: AuthUser;
}

export interface Area {
  id: string;
  name: string;
  _count?: { locations: number };
}

export interface AreaDetail {
  id: string;
  name: string;
  locations: Location[];
}

export interface Location {
  id: string;
  name: string;
  category?: string | null;
  mapUrl?: string | null;
  imageUrl?: string | null;
  ticketInfo?: string | null;
  isCoachRegistrationOpen?: boolean;
  areaId?: string;
  areaName?: string;
  regularPrice?: number;
}

export interface PackageLocation {
  id?: string;
  name: string;
  category?: string | null;
  mapUrl?: string | null;
  imageUrl?: string | null;
  area?: { id?: string; name: string } | null;
}

export interface LessonPackage {
  id: string;
  locationId?: string;
  type?: string;
  ageCategory?: 'ALL' | 'ANAK' | 'DEWASA';
  price: number;
  registrationFee?: number;
  sessionCount?: number;
  description?: string | null;
  location?: PackageLocation | null;
}

export interface SessionSlot {
  id: string;
  dayOfWeek: string;
  sessionName: string;
  startTime: string;
  endTime: string;
  locationId: string | null;
}

export interface AvailableInstructor {
  id?: string;
  instructorId: string;
  fullName: string;
  profilePictureUrl?: string | null;
  experience?: string | null;
  license?: string | null;
  shortBio?: string | null;
  currentStudentCount: number;
  maxCapacity: number;
  currentSlots?: number;
  remainingSlots?: number;
}

export interface ProgramCatalogItem {
  id: string;
  locationId?: string;
  type?: string;
  ageCategory?: 'ALL' | 'ANAK' | 'DEWASA';
  price: number;
  registrationFee?: number;
  sessionCount?: number;
  description?: string | null;
  poolName: string;
  areaName: string | null;
  mapUrl: string | null;
  category: string | null;
  imageUrl?: string | null;
  ticketInfo?: string | null;
  isCoachRegistrationOpen?: boolean;
}

export type Gender = 'Laki-Laki' | 'Perempuan';
export type ShirtSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
export type PaymentMethod = 'QRIS' | 'Transfer Bank' | 'Cash';
export type PaymentMethodApi = 'QRIS' | 'BANK_TRANSFER' | 'CASH';
