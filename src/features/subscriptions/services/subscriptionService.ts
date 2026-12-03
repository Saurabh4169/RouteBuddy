import { services } from '@/services';

export const subscriptionService = {
  listSubscriptions: () => services.subscriptions.listSubscriptions(),
  toggleAutoRenew: (id: string, autoRenew: boolean) =>
    services.subscriptions.toggleAutoRenew(id, autoRenew),
  togglePause: (id: string, pause: boolean) => services.subscriptions.togglePause(id, pause),
};
