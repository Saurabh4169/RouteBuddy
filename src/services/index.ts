import { env } from '@/lib/env';
import type { ServiceAdapters } from './contracts';
import { authMockAdapter } from './mock/authMock';
import {
  bookingsMockAdapter,
  routesMockAdapter,
  subscriptionsMockAdapter,
  supportMockAdapter,
  tripsMockAdapter,
} from './mock/customerMock';
import { adminMockAdapter, companyMockAdapter, driverMockAdapter } from './mock/portalsMock';

const mockServices: ServiceAdapters = {
  auth: authMockAdapter,
  routes: routesMockAdapter,
  bookings: bookingsMockAdapter,
  subscriptions: subscriptionsMockAdapter,
  trips: tripsMockAdapter,
  company: companyMockAdapter,
  driver: driverMockAdapter,
  admin: adminMockAdapter,
  support: supportMockAdapter,
};

/**
 * Single data access entrypoint for the entire application.
 * Swap `mockServices` with `supabaseServices` when connecting live Supabase tables & auth.
 */
export const services: ServiceAdapters = env.VITE_USE_MOCK_API ? mockServices : mockServices;
