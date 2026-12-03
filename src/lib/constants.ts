import type { NoidaZone, UserRole } from '@/types/global';

export const ROLE_HOME_PATH: Record<UserRole, string> = {
  customer: '/app',
  company: '/company',
  driver: '/driver',
  admin: '/admin',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  customer: 'Commuter / Parent',
  company: 'Company / HR',
  driver: 'Driver / Vehicle Owner',
  admin: 'RouteBuddy Operations',
};

export const NOIDA_ZONES: NoidaZone[] = [
  { id: 'sec-52', name: 'Sector 52 Metro', cluster: 'Central Noida', landmark: 'Blue Line Gate 2', lat: 28.5975, lng: 77.3621 },
  { id: 'sec-62', name: 'Sector 62 Electronic City', cluster: 'IT Corridor', landmark: 'Stellar IT Park', lat: 28.6279, lng: 77.3649 },
  { id: 'sec-63', name: 'Sector 63 IT Hub', cluster: 'IT Corridor', landmark: 'A-Block Metro Gate', lat: 28.6289, lng: 77.3812 },
  { id: 'sec-18', name: 'Sector 18 Market', cluster: 'West Noida', landmark: 'DLP Mall Dropbay', lat: 28.5708, lng: 77.3261 },
  { id: 'sec-16', name: 'Sector 16 Film City', cluster: 'West Noida', landmark: 'Metro Exit 1', lat: 28.5785, lng: 77.3175 },
  { id: 'sec-76', name: 'Sector 76 Amrapali', cluster: 'Central Noida', landmark: 'Silicon City Gate', lat: 28.5673, lng: 77.3834 },
  { id: 'sec-126', name: 'Sector 126 Expressway', cluster: 'Expressway', landmark: 'HCL / Amity Gate', lat: 28.5432, lng: 77.3331 },
  { id: 'sec-137', name: 'Sector 137 Metro', cluster: 'Expressway', landmark: 'Advant Navis Park', lat: 28.5048, lng: 77.4112 },
  { id: 'botanical', name: 'Botanical Garden', cluster: 'Transit Hub', landmark: 'Magenta Interchange', lat: 28.5641, lng: 77.3342 },
  { id: 'sec-15', name: 'Sector 15 Metro', cluster: 'West Noida', landmark: 'Nayabans Crossing', lat: 28.5849, lng: 77.3114 },
];

export const PLATFORM_FEE_RATE = 0.15;
export const DEFAULT_PAGE_SIZE = 10;
export const SEARCH_DEBOUNCE_MS = 300;
export const OTP_RESEND_SECONDS = 30;
export const MAX_IMAGE_UPLOAD_KB = 200;
