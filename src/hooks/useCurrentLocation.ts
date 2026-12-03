import { useCallback, useState } from 'react';
import { NOIDA_ZONES } from '@/lib/constants';
import type { NoidaZone } from '@/types/global';

export interface DetectedLocation {
  lat: number;
  lng: number;
  nearestZone: NoidaZone;
  distanceKm: number;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const r = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * r * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearestNoidaZone(lat: number, lng: number): { zone: NoidaZone; distanceKm: number } {
  let best = NOIDA_ZONES[0]!;
  let minDist = Number.POSITIVE_INFINITY;

  for (const zone of NOIDA_ZONES) {
    const dist = haversineKm(lat, lng, zone.lat, zone.lng);
    if (dist < minDist) {
      minDist = dist;
      best = zone;
    }
  }

  return { zone: best, distanceKm: Math.round(minDist * 10) / 10 };
}

export function useCurrentLocation() {
  const [locating, setLocating] = useState(false);
  const [location, setLocation] = useState<DetectedLocation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const detect = useCallback((): Promise<DetectedLocation | null> => {
    setError(null);
    if (!('geolocation' in navigator)) {
      const msg = 'Location access is not supported in this browser.';
      setError(msg);
      return Promise.resolve(null);
    }

    setLocating(true);
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const { zone, distanceKm } = findNearestNoidaZone(latitude, longitude);
          const detected: DetectedLocation = {
            lat: latitude,
            lng: longitude,
            nearestZone: zone,
            distanceKm,
          };
          setLocation(detected);
          setLocating(false);
          resolve(detected);
        },
        (geoErr) => {
          const msg =
            geoErr.code === geoErr.PERMISSION_DENIED
              ? 'Location permission denied. Please allow access or pick a Noida sector.'
              : 'Could not detect GPS location. Try picking your sector manually.';
          setError(msg);
          setLocating(false);
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 },
      );
    });
  }, []);

  return { locating, location, error, detect };
}
