import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { DEFAULT_PAGE_SIZE } from '@/lib/constants';
import { routesService } from '../services/routesService';
import type { RouteSearchFilters } from '../types';

export function useInfiniteRoutes(filters: Omit<RouteSearchFilters, 'page' | 'pageSize'>) {
  return useInfiniteQuery({
    queryKey: ['routes', 'search', filters],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      routesService.searchRoutes({
        ...filters,
        page: pageParam,
        pageSize: DEFAULT_PAGE_SIZE,
      }),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.page + 1 : undefined),
    placeholderData: keepPreviousData,
  });
}

export function useRouteDetail(routeId: string | undefined) {
  return useQuery({
    queryKey: ['routes', 'detail', routeId],
    queryFn: () => routesService.getRouteDetail(routeId!),
    enabled: Boolean(routeId),
  });
}
