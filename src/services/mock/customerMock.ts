import { DEFAULT_PAGE_SIZE, NOIDA_ZONES, PLATFORM_FEE_RATE } from '@/lib/constants';
import { sleep } from '@/lib/utils';
import { PASS_CATALOG_TIERS } from '@/features/subscriptions/data/passCatalog';
import type { CustomerSubscription } from '@/features/subscriptions/types';
import type { ServiceAdapters } from '@/services/contracts';
import { emitMockTripUpdate } from '@/services/realtimeService';
import type { TripStage } from '@/types/global';
import { mockState } from './mockDb';

function paginate<T>(items: T[], page = 1, pageSize = DEFAULT_PAGE_SIZE) {
  const start = (page - 1) * pageSize;
  const slice = items.slice(start, start + pageSize);
  return {
    items: slice,
    total: items.length,
    page,
    pageSize,
    hasMore: start + slice.length < items.length,
  };
}

export const routesMockAdapter: ServiceAdapters['routes'] = {
  async searchRoutes(filters) {
    await sleep(260);
    const q = filters.query?.trim().toLowerCase() ?? '';
    const filtered = mockState.routes.filter((r) => {
      if (filters.pickupZoneId && filters.pickupZoneId !== 'all' && r.pickupZoneId !== filters.pickupZoneId) {
        return false;
      }
      if (filters.dropZoneId && filters.dropZoneId !== 'all' && r.dropZoneId !== filters.dropZoneId) {
        return false;
      }
      if (filters.serviceType && filters.serviceType !== 'all' && r.serviceType !== filters.serviceType) {
        return false;
      }
      if (filters.rideMode === 'shared_seat' && r.availableSeats <= 0) {
        return false;
      }
      if (q) {
        const hay = `${r.title} ${r.corridorCode} ${r.pickupZoneName} ${r.dropZoneName} ${r.vehicleModel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    // Project only summary fields (equivalent to narrow SELECT columns in Supabase)
    const summaries = filtered.map(({ stops: _s, pricingBreakdown: _p, safetyFeatures: _sf, ...summary }) => summary);
    return paginate(summaries, filters.page, filters.pageSize);
  },

  async getRouteDetail(routeId) {
    await sleep(220);
    const route = mockState.routes.find((r) => r.id === routeId);
    if (!route) throw new Error('Route not found');
    return route;
  },
};

export const bookingsMockAdapter: ServiceAdapters['bookings'] = {
  async createBooking(input) {
    await sleep(340);
    const route = mockState.routes.find((r) => r.id === input.routeId);
    if (!route) throw new Error('Selected route no longer exists.');

    const seatCount = input.rideMode === 'private_vehicle' ? 1 : Math.max(1, input.seatNumbers.length);
    const unitPrice =
      input.rideMode === 'private_vehicle'
        ? route.privateVehicleMonthlyInr
        : input.cadence === 'daily'
          ? route.dailyPriceInr
          : input.cadence === 'weekly'
            ? route.weeklyPriceInr
            : route.monthlyPriceInr;

    const totalInr = unitPrice * seatCount;
    const platformFeeInr = Math.round(totalInr * PLATFORM_FEE_RATE);
    const subtotalInr = totalInr - platformFeeInr;
    const pickupName = NOIDA_ZONES.find((z) => z.id === input.pickupStopId)?.name ?? route.pickupZoneName;
    const dropName = NOIDA_ZONES.find((z) => z.id === input.dropStopId)?.name ?? route.dropZoneName;

    const booking = {
      id: `bk-${Math.floor(1050 + Math.random() * 8900)}`,
      routeId: route.id,
      routeTitle: route.title,
      corridorCode: route.corridorCode,
      serviceType: route.serviceType,
      rideMode: input.rideMode,
      cadence: input.cadence,
      seatNumbers: input.rideMode === 'private_vehicle' ? [1, 2, 3, 4] : input.seatNumbers,
      pickupZoneName: pickupName,
      dropZoneName: dropName,
      departureTime: route.departureTime,
      startDate: input.startDate,
      driverName: route.driverName,
      driverPhone: '9910334455',
      vehicleLabel: `${route.vehicleModel} • ${route.vehiclePlate}`,
      subtotalInr,
      platformFeeInr,
      totalInr,
      status: 'confirmed' as const,
      createdAt: new Date().toISOString(),
    };

    mockState.bookings.unshift(booking);

    if (input.cadence === 'monthly') {
      mockState.subscriptions.unshift({
        id: `sub-${Math.floor(920 + Math.random() * 900)}`,
        routeId: route.id,
        routeTitle: route.title,
        serviceType: route.serviceType,
        rideMode: input.rideMode,
        cadence: 'monthly',
        seatLabel:
          input.rideMode === 'private_vehicle'
            ? 'Full Private Vehicle'
            : `Seat ${input.seatNumbers.map((s) => `#${s}`).join(', ')}`,
        pickupZoneName: pickupName,
        dropZoneName: dropName,
        departureTime: route.departureTime,
        driverName: route.driverName,
        vehiclePlate: route.vehiclePlate,
        monthlyFeeInr: totalInr,
        platformFeeInr,
        nextBillingDate: '2027-01-03',
        ridesRemaining: 22,
        totalRidesInPlan: 22,
        autoRenew: true,
        status: 'active',
      });
    }

    return booking;
  },

  async listBookings(query) {
    await sleep(240);
    const items =
      query.status && query.status !== 'all'
        ? mockState.bookings.filter((b) => b.status === query.status)
        : mockState.bookings;
    return paginate(items, query.page, query.pageSize);
  },

  async cancelBooking(bookingId) {
    await sleep(240);
    const target = mockState.bookings.find((b) => b.id === bookingId);
    if (!target) throw new Error('Booking not found');
    target.status = 'cancelled';
    return { ...target };
  },
};

export const subscriptionsMockAdapter: ServiceAdapters['subscriptions'] = {
  async listSubscriptions() {
    await sleep(220);
    return [...mockState.subscriptions];
  },

  async purchasePass(input) {
    await sleep(320);
    const tier = PASS_CATALOG_TIERS.find((t) => t.id === input.tierId);
    const route = mockState.routes.find((r) => r.id === input.routeId) ?? mockState.routes[0];
    if (!tier || !route) throw new Error('Unable to activate pass for selected route.');

    const nextDate = new Date(Date.now() + tier.validityDays * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);

    const newSub: CustomerSubscription = {
      id: `sub-${Math.floor(1100 + Math.random() * 8800)}`,
      routeId: route.id,
      routeTitle: route.title,
      serviceType: route.serviceType,
      rideMode: 'shared_seat',
      cadence: tier.cadence,
      passName: tier.name,
      durationLabel: tier.durationLabel,
      perks: tier.features.slice(0, 3),
      cardTheme: tier.theme,
      seatLabel: `Seat #${Math.floor(1 + Math.random() * 6)} (Priority)`,
      pickupZoneName: route.pickupZoneName,
      dropZoneName: route.dropZoneName,
      departureTime: route.departureTime,
      driverName: route.driverName,
      vehiclePlate: route.vehiclePlate,
      monthlyFeeInr: tier.priceInr,
      platformFeeInr: Math.round(tier.priceInr * PLATFORM_FEE_RATE),
      nextBillingDate: nextDate,
      ridesRemaining: tier.totalRides,
      totalRidesInPlan: tier.totalRides,
      autoRenew: input.autoRenew,
      status: 'active',
    };

    mockState.subscriptions.unshift(newSub);
    return { ...newSub };
  },

  async toggleAutoRenew(subscriptionId, autoRenew) {
    await sleep(180);
    const sub = mockState.subscriptions.find((s) => s.id === subscriptionId);
    if (!sub) throw new Error('Subscription not found');
    sub.autoRenew = autoRenew;
    return { ...sub };
  },

  async togglePause(subscriptionId, pause) {
    await sleep(180);
    const sub = mockState.subscriptions.find((s) => s.id === subscriptionId);
    if (!sub) throw new Error('Subscription not found');
    sub.status = pause ? 'paused' : 'active';
    return { ...sub };
  },
};

const STAGE_ORDER: TripStage[] = ['scheduled', 'driver_en_route', 'arrived_pickup', 'in_transit', 'completed'];

export const tripsMockAdapter: ServiceAdapters['trips'] = {
  async getActiveTrip() {
    await sleep(220);
    return { ...mockState.activeTrip, timeline: [...mockState.activeTrip.timeline] };
  },

  async listTripHistory(query) {
    await sleep(220);
    const items =
      query.status && query.status !== 'all'
        ? mockState.tripHistory.filter((t) => t.status === query.status)
        : mockState.tripHistory;
    return paginate(items, query.page, query.pageSize);
  },

  async rateTrip(tripId, rating) {
    await sleep(180);
    const item = mockState.tripHistory.find((t) => t.id === tripId);
    if (!item) throw new Error('Trip record not found');
    item.ratingGiven = rating;
    return { ...item };
  },

  async advanceMockTripStage(tripId) {
    await sleep(200);
    const currentIdx = STAGE_ORDER.indexOf(mockState.activeTrip.stage);
    const nextStage = STAGE_ORDER[(currentIdx + 1) % STAGE_ORDER.length]!;
    mockState.activeTrip.stage = nextStage;
    mockState.activeTrip.etaMinutes = nextStage === 'completed' ? 0 : Math.max(1, 15 - currentIdx * 4);
    mockState.activeTrip.timeline = mockState.activeTrip.timeline.map((step) => ({
      ...step,
      completed: STAGE_ORDER.indexOf(step.stage) <= STAGE_ORDER.indexOf(nextStage),
    }));
    emitMockTripUpdate({
      tripId,
      stage: nextStage,
      etaMinutes: mockState.activeTrip.etaMinutes,
      currentStop: mockState.activeTrip.currentStop,
      updatedAt: new Date().toISOString(),
    });
    return { ...mockState.activeTrip, timeline: [...mockState.activeTrip.timeline] };
  },
};

export const supportMockAdapter: ServiceAdapters['support'] = {
  async listTickets() {
    await sleep(200);
    return [...mockState.supportTickets];
  },

  async createTicket(input) {
    await sleep(260);
    const ticket = {
      id: `sup-${Date.now()}`,
      ticketCode: `RB-SUP-${Math.floor(120 + Math.random() * 800)}`,
      ...input,
      status: 'open' as const,
      createdAt: new Date().toISOString(),
    };
    mockState.supportTickets.unshift(ticket);
    return ticket;
  },
};
