import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatINR, formatTimeIN } from '@/lib/formatters';
import type { RoutePlanSummary } from '@/features/routes/types';

const CORRIDOR_IMAGES: Record<string, string> = {
  'rt-52-62-m1': '/images/corridor-sec62.jpg',
  'rt-76-126-m2': '/images/corridor-expressway.jpg',
  'rt-18-137-m3': '/images/corridor-sec137.jpg',
  'rt-52-dps-s1': '/images/corridor-school.jpg',
  'rt-bot-62-p1': '/images/hero-noida.jpg',
};

const FALLBACK_IMAGES = [
  '/images/corridor-sec62.jpg',
  '/images/corridor-expressway.jpg',
  '/images/corridor-sec137.jpg',
  '/images/corridor-school.jpg',
];

interface CorridorShowcaseCardProps {
  route: RoutePlanSummary;
  index: number;
}

export function CorridorShowcaseCard({ route, index }: CorridorShowcaseCardProps) {
  const imageSrc =
    CORRIDOR_IMAGES[route.id] ?? FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]!;
  const shortTitle = `${route.pickupZoneName
    .replace(' Metro', '')
    .replace(' Electronic City', '')
    .replace(' Amrapali', '')
    .replace(' Market', '')} → ${route.dropZoneName
    .replace(' Electronic City', '')
    .replace(' Expressway', '')
    .replace(' Metro', '')
    .replace(' IT Hub', '')}`;

  return (
    <Link
      to={`/app/routes/${route.id}`}
      className="group relative flex h-[196px] w-[calc((100%-0.75rem)/2)] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl bg-zinc-900 p-3.5 text-white shadow-soft transition-transform duration-150 active:scale-[0.98]"
    >
      <img
        src={imageSrc}
        alt={route.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/25"
        aria-hidden="true"
      />

      <div className="relative z-10 flex justify-end">
        <span className="rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-medium text-white/95 backdrop-blur-sm">
          {formatTimeIN(route.departureTime)}
        </span>
      </div>

      <div className="relative z-10 space-y-0.5">
        <p className="line-clamp-2 text-[13px] font-bold leading-tight">{shortTitle}</p>
        <p className="text-[11px] text-white/85">{formatINR(route.monthlyPriceInr)}/mo</p>
        <p className="inline-flex items-center gap-1 pt-0.5 text-[11px] font-semibold text-amber-300">
          <Star className="h-3 w-3 fill-current" aria-hidden="true" />
          {route.driverRating.toFixed(1)}
        </p>
      </div>
    </Link>
  );
}
