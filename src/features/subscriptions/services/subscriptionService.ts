import { services } from '@/services';
import type { PurchasePassInput } from '../types';

export const subscriptionService = {
  listSubscriptions: () => services.subscriptions.listSubscriptions(),
  purchasePass: (input: PurchasePassInput) => services.subscriptions.purchasePass(input),
  toggleAutoRenew: (id: string, autoRenew: boolean) =>
    services.subscriptions.toggleAutoRenew(id, autoRenew),
  togglePause: (id: string, pause: boolean) => services.subscriptions.togglePause(id, pause),
};
