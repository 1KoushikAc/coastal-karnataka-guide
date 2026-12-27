// mobile/src/engine/discovery/collections.ts
// =============================================================================
// M12: Discovery Collections — 8 Curated Thematic Collections
// =============================================================================
// Curated thematic collections connecting Histacharya's 52 verified attractions.
// Built purely from local verified data.
// =============================================================================

import { attractions } from '@data/index';
import type { Attraction } from '@shared-types/index';
import type { DiscoveryCollection, DiscoveryCollectionId } from './types';

export const DISCOVERY_COLLECTIONS: readonly DiscoveryCollection[] = [
  {
    id: 'beaches-coastal-escapes',
    title: 'Beaches & Coastal Escapes',
    tagline: 'Arabian Sea shorelines, estuaries, and lighthouse cliffs',
    description:
      'From bustling surf spots to tranquil palm-fringed sands along Mangaluru’s coastline.',
    icon: '🏖️',
    category: 'coastal',
    attractionIds: [
      'panambur-beach',
      'tannirbhavi-beach',
      'surathkal-beach-lighthouse',
      'someshwara-beach',
      'ullal-beach',
      'sasihithlu-beach',
      'mukka-beach',
      'bengre-beach',
      'sunset-point-bengre',
      'hosabettu-beach',
      'chitrapura-beach',
      'mulki-backwaters-surf',
    ],
  },
  {
    id: 'temples-spiritual-heritage',
    title: 'Temples & Spiritual Heritage',
    tagline: 'Centuries-old coastal shrines and sacred tirthas',
    description:
      'Venerated Dravidian, Shaivite, and Shakta sanctuaries across coastal Karnataka.',
    icon: '🪔',
    category: 'religious',
    attractionIds: [
      'kadri-manjunatha-temple',
      'mangaladevi-temple',
      'kudroli-gokarnanatheshwara-temple',
      'surathkal-sadashiva-mahaganapathy-temple',
      'someshwara-temple',
      'kudupu-ananthapadmanabha-temple',
      'maroli-suryanarayana-temple',
      'panambur-nandaneshwara-temple',
      'car-street-venkataramana-temple',
      'kateel-durgaparameshwari-temple',
      'polali-rajarajeshwari-temple',
      'bappanadu-durgaparameshwari-temple',
      'sharavu-mahaganapathi-temple',
    ],
  },
  {
    id: 'churches-religious-heritage',
    title: 'Churches & Religious Heritage',
    tagline: 'Historic cathedrals, hill shrines, and ancient mosques',
    description:
      'Spiritual architecture spanning Jesuit frescoes, Gothic spires, and historic Islamic woodwork.',
    icon: '⛪',
    category: 'religious',
    attractionIds: [
      'st-aloysius-chapel',
      'milagres-church',
      'rosario-cathedral',
      'infant-jesus-shrine',
      'st-lawrence-church-bondel',
      'holy-cross-church-cordel',
      'zeenath-baksh-juma-masjid',
      'ullal-syed-madani-dargah',
      'moodabidri-saavira-kambada-basadi',
    ],
  },
  {
    id: 'history-architecture',
    title: 'History & Architecture',
    tagline: 'Laterite forts, colonial museums, and carved stone pillars',
    description:
      'Defensive watchtowers, European Renaissance frescoes, and thousand-pillar basadis.',
    icon: '🏛️',
    category: 'history',
    attractionIds: [
      'sultan-battery',
      'bejai-museum',
      'aloyseum-museum',
      'pandava-caves',
      'central-market-old-port-bunder',
      'st-aloysius-chapel',
      'moodabidri-saavira-kambada-basadi',
      'kudroli-gokarnanatheshwara-temple',
      'kadri-manjunatha-temple',
    ],
  },
  {
    id: 'nature-green-escapes',
    title: 'Nature & Green Escapes',
    tagline: 'Cascading seasonal falls, hillside lookouts, and tree sanctuaries',
    description:
      'Quiet verdant retreats, botanical parks, and river valley viewpoints.',
    icon: '🌿',
    category: 'nature',
    attractionIds: [
      'pilikula-nisargadhama',
      'tannirbhavi-tree-park',
      'kadri-park',
      'tagore-park',
      'adyar-falls',
      'adyar-view-point',
      'adyapady-dam',
      'saripalla-viewpoint',
      'arbi-falls',
      'netravathi-view-point',
      'sammilan-shetty-butterfly-park',
    ],
  },
  {
    id: 'sunset-photography-spots',
    title: 'Sunset & Photography Spots',
    tagline: 'Golden hour vistas across headlands, rock ridges, and river estuaries',
    description:
      'Vantage points for dramatic sea sunsets, rocky formations, and expansive backwaters.',
    icon: '🌅',
    category: 'coastal',
    attractionIds: [
      'sunset-point-bengre',
      'surathkal-beach-lighthouse',
      'someshwara-beach',
      'tannirbhavi-beach',
      'netravathi-view-point',
      'adyar-view-point',
      'saripalla-viewpoint',
      'sultan-battery',
      'sasihithlu-beach',
      'ullal-beach',
    ],
  },
  {
    id: 'family-experiences',
    title: 'Family Experiences',
    tagline: 'Interactive nature walks, heritage collections, and safe beaches',
    description:
      'Engaging, all-ages attractions featuring wildlife, science exhibits, and coastal recreation.',
    icon: '👨‍👩‍👧‍👦',
    category: 'nature',
    attractionIds: [
      'pilikula-nisargadhama',
      'tannirbhavi-tree-park',
      'panambur-beach',
      'kadri-park',
      'tagore-park',
      'bejai-museum',
      'aloyseum-museum',
      'swami-vivekananda-planetarium',
      'sammilan-shetty-butterfly-park',
      'mulki-backwaters-surf',
    ],
  },
  {
    id: 'nearby-day-trips',
    title: 'Nearby Day Trips',
    tagline: 'Excursions beyond city limits into coastal towns and Jain heritage hubs',
    description:
      'Day-trip destinations across Udupi, Moodabidri, Mulki, and the coastal hinterland.',
    icon: '🚗',
    category: 'history',
    attractionIds: [
      'sammilan-shetty-butterfly-park',
      'moodabidri-saavira-kambada-basadi',
      'mulki-backwaters-surf',
      'udupi-malpe-st-marys-island',
      'kateel-durgaparameshwari-temple',
      'polali-rajarajeshwari-temple',
      'bappanadu-durgaparameshwari-temple',
    ],
  },
];

const COLLECTION_MAP: ReadonlyMap<DiscoveryCollectionId, DiscoveryCollection> = new Map(
  DISCOVERY_COLLECTIONS.map((c) => [c.id, c]),
);

const ATTRACTION_MAP: ReadonlyMap<string, Attraction> = new Map(
  attractions.map((a) => [a.id, a]),
);

/**
 * Returns all 8 curated discovery collections.
 */
export function getDiscoveryCollections(): readonly DiscoveryCollection[] {
  return DISCOVERY_COLLECTIONS;
}

/**
 * Returns a specific collection by its ID.
 */
export function getCollectionById(
  id: DiscoveryCollectionId,
): DiscoveryCollection | undefined {
  return COLLECTION_MAP.get(id);
}

/**
 * Returns all attractions belonging to a collection.
 */
export function getAttractionsForCollection(
  id: DiscoveryCollectionId,
): readonly Attraction[] {
  const collection = COLLECTION_MAP.get(id);
  if (!collection) return [];
  return collection.attractionIds
    .map((attrId) => ATTRACTION_MAP.get(attrId))
    .filter((a): a is Attraction => a !== undefined);
}
