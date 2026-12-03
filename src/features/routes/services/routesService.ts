import { services } from '@/services';
import type { RouteSearchFilters } from '../types';

export const routesService = {
  searchRoutes: (filters: RouteSearchFilters) => services.routes.searchRoutes(filters),
  getRouteDetail: (routeId: string) => services.routes.getRouteDetail(routeId),
};
