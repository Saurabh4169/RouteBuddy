export type UserRole = 'customer' | 'company' | 'driver' | 'admin';

export type ServiceType =
  | 'office_commute'
  | 'group_van'
  | 'school_van'
  | 'personal_driver'
  | 'company_shuttle';

export type RideMode = 'shared_seat' | 'private_vehicle';

export type PlanCadence = 'daily' | 'weekly' | 'monthly';

export type BookingStatus = 'pending_driver' | 'confirmed' | 'active' | 'completed' | 'cancelled';

export type TripStage =
  | 'scheduled'
  | 'driver_en_route'
  | 'arrived_pickup'
  | 'in_transit'
  | 'completed';

export type DocVerificationStatus = 'not_uploaded' | 'pending_review' | 'verified' | 'rejected' | 'expiring_soon';

export type DriverDocType =
  | 'driving_licence'
  | 'vehicle_rc'
  | 'insurance'
  | 'fitness_permit'
  | 'puc_certificate'
  | 'police_verification';

export interface NoidaZone {
  id: string;
  name: string;
  cluster: string;
  landmark: string;
  lat: number;
  lng: number;
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: UserRole;
  city: string;
  homeZoneId?: string;
  companyName?: string;
  vehicleNumber?: string;
  avatarUrl?: string;
  isOnboarded: boolean;
  createdAt: string;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  user: UserProfile;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
