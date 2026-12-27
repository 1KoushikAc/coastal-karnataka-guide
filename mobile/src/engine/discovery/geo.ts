// mobile/src/engine/discovery/geo.ts
// =============================================================================
// M12: Geographical Discovery — 6 Regional Zones
// =============================================================================
// Organises all 52 attractions across 6 distinct geographical zones.
// Distinguishes central city landmarks from distant day-trip destinations,
// ensuring walking tours stay within feasible urban boundaries.
// =============================================================================

import { attractions } from '@data/index';
import type { Attraction, RegionGroup } from '@shared-types/index';
import type { GeographicZone, GeographicZoneId } from './types';

export const GEOGRAPHIC_ZONES: readonly GeographicZone[] = [
  {
    id: 'central-mangaluru',
    name: 'Central Mangaluru',
    tagline: 'Historic core, port quarters, and sacred sanctuaries',
    description:
      'The commercial and cultural heart of Mangaluru, featuring St. Aloysius Chapel, Old Bunder, and vibrant marketplaces.',
    icon: '🏙️',
    attractionIds: attractions
      .filter((a) => a.regionGroup === 'central-mangaluru')
      .map((a) => a.id),
  },
  {
    id: 'northern-mangaluru',
    name: 'Northern Mangaluru',
    tagline: 'Lighthouse headlands, Kadri hills, and sandy stretches',
    description:
      'Extending from Kadri Manjunatha and Sultan Battery northwards to Panambur, Surathkal, and Mukka.',
    icon: '🧭',
    attractionIds: attractions
      .filter((a) => a.regionGroup === 'northern-mangaluru')
      .map((a) => a.id),
  },
  {
    id: 'southern-mangaluru',
    name: 'Southern Mangaluru',
    tagline: 'Someshwara rock ridges, Ullal shores, and ancient shrines',
    description:
      'The southern coastal belt where the Netravathi river meets the sea, home to Mangaladevi Temple, Someshwara, and Ullal.',
    icon: '🌊',
    attractionIds: attractions
      .filter((a) => a.regionGroup === 'southern-mangaluru')
      .map((a) => a.id),
  },
  {
    id: 'eastern-outskirts',
    name: 'Eastern Outskirts',
    tagline: 'Pilikula biological park, seasonal falls, and valley lookouts',
    description:
      'Verdant hinterland hills featuring Pilikula Nisargadhama, Kudupu Temple, Adyar viewpoints, and valley dams.',
    icon: '🌄',
    attractionIds: attractions
      .filter((a) => a.regionGroup === 'eastern-outskirts')
      .map((a) => a.id),
  },
  {
    id: 'nearby-coastal',
    name: 'Nearby Coastal Destinations',
    tagline: 'Estuary backwaters, surfing havens, and historic shrines',
    description:
      'Coastal destinations north of the city, including Sasihithlu estuary, Mulki kayak backwaters, and Bappanadu.',
    icon: '⛵',
    attractionIds: attractions
      .filter((a) => a.regionGroup === 'nearby-coastal')
      .map((a) => a.id),
  },
  {
    id: 'nearby-western-ghats',
    name: 'Nearby Regional Excursions',
    tagline: 'Jain heritage basadis, river shrines, and butterfly reserves',
    description:
      'Rich day excursions to Moodabidri 1000-pillar basadi, Kateel island temple, Polali, and Belvai butterfly sanctuary.',
    icon: '⛰️',
    attractionIds: attractions
      .filter((a) => a.regionGroup === 'nearby-western-ghats')
      .map((a) => a.id),
  },
];

const ZONE_MAP: ReadonlyMap<GeographicZoneId, GeographicZone> = new Map(
  GEOGRAPHIC_ZONES.map((z) => [z.id, z]),
);

const ATTRACTION_MAP: ReadonlyMap<string, Attraction> = new Map(
  attractions.map((a) => [a.id, a]),
);

/**
 * Returns all 6 geographical zones.
 */
export function getGeographicZones(): readonly GeographicZone[] {
  return GEOGRAPHIC_ZONES;
}

/**
 * Returns a specific zone by ID.
 */
export function getZoneById(id: GeographicZoneId): GeographicZone | undefined {
  return ZONE_MAP.get(id);
}

/**
 * Returns all attractions belonging to a geographical zone.
 */
export function getAttractionsForZone(id: GeographicZoneId): readonly Attraction[] {
  const zone = ZONE_MAP.get(id);
  if (!zone) return [];
  return zone.attractionIds
    .map((attrId) => ATTRACTION_MAP.get(attrId))
    .filter((a): a is Attraction => a !== undefined);
}

/**
 * Returns true if an attraction is considered a distant day trip or regional excursion
 * that should not be included in standard walking tours.
 */
export function isDistantDayTrip(attraction: Attraction): boolean {
  return (
    attraction.geographicScope === 'nearby-day-trip' ||
    attraction.regionGroup === 'nearby-western-ghats' ||
    attraction.regionGroup === 'nearby-coastal'
  );
}
