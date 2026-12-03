import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { subscriptionService } from '../services/subscriptionService';
import type { CustomerSubscription, PurchasePassInput } from '../types';

export function useSubscriptions() {
  return useQuery({
    queryKey: ['subscriptions', 'list'],
    queryFn: subscriptionService.listSubscriptions,
  });
}

export function usePurchasePass() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: PurchasePassInput) => subscriptionService.purchasePass(input),
    onSuccess: (created) => {
      qc.setQueryData<CustomerSubscription[]>(['subscriptions', 'list'], (old) =>
        old ? [created, ...old] : [created],
      );
      toast.success(`${created.passName ?? 'Commute Pass'} activated on ${created.routeTitle}`);
    },
    onError: () => {
      toast.error('Could not activate commute pass. Please retry.');
    },
  });
}

export function useToggleAutoRenew() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, autoRenew }: { id: string; autoRenew: boolean }) =>
      subscriptionService.toggleAutoRenew(id, autoRenew),
    onMutate: async ({ id, autoRenew }) => {
      await qc.cancelQueries({ queryKey: ['subscriptions', 'list'] });
      const prev = qc.getQueryData<CustomerSubscription[]>(['subscriptions', 'list']);
      qc.setQueryData<CustomerSubscription[]>(['subscriptions', 'list'], (old) =>
        old?.map((item) => (item.id === id ? { ...item, autoRenew } : item)),
      );
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) qc.setQueryData(['subscriptions', 'list'], ctx.prev);
      toast.error('Could not update auto-renew setting');
    },
    onSuccess: (updated) => {
      toast.success(updated.autoRenew ? 'Auto-renew enabled' : 'Auto-renew turned off');
    },
  });
}

export function useTogglePauseSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, pause }: { id: string; pause: boolean }) =>
      subscriptionService.togglePause(id, pause),
    onMutate: async ({ id, pause }) => {
      await qc.cancelQueries({ queryKey: ['subscriptions', 'list'] });
      const prev = qc.getQueryData<CustomerSubscription[]>(['subscriptions', 'list']);
      qc.setQueryData<CustomerSubscription[]>(['subscriptions', 'list'], (old) =>
        old?.map((item) =>
          item.id === id ? { ...item, status: pause ? 'paused' : 'active' } : item,
        ),
      );
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) qc.setQueryData(['subscriptions', 'list'], ctx.prev);
      toast.error('Failed to update pass status');
    },
    onSuccess: (updated) => {
      toast.success(updated.status === 'paused' ? 'Pass paused' : 'Pass resumed');
    },
  });
}
