// mobile/src/engine/discovery/related.ts
// =============================================================================
// M12: Related Attractions Engine — Proximity & Cultural Relevance
// =============================================================================
// Computes intelligent related attraction recommendations for any destination.
// Combines great-circle Haversine distance with category overlap and regional context.
// No fabricated distances or travel times.
// =============================================================================

import { attractions } from '@data/index';
import type { Attraction } from '@shared-types/index';
import { computeDistanceMeters } from '../distance';
import type { RelatedAttractionItem } from './types';

/**
 * Formats distance in meters into human-readable metric string.
 */
export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }
  const km = meters / 1000;
  return `${km < 10 ? km.toFixed(1) : Math.round(km)} km`;
}

/**
 * Generates an editorial explanation of why two attractions are related.
 */
function buildRelationshipReason(
  source: Attraction,
  target: Attraction,
  distanceMeters: number,
): string {
  const distStr = formatDistance(distanceMeters);

  // Check known iconic sister pairs
  const pairKey = [source.id, target.id].sort().join(':');
  if (pairKey === 'someshwara-beach:someshwara-temple') {
    return `Adjacent sacred cliff temple (${distStr})`;
  }
  if (pairKey === 'tannirbhavi-beach:tannirbhavi-tree-park') {
    return `Adjoining beachfront tree sanctuary (${distStr})`;
  }
  if (pairKey === 'aloyseum-museum:st-aloysius-chapel') {
    return `Within the same historic college campus (${distStr})`;
  }
  if (pairKey === 'kadri-manjunatha-temple:kadri-park') {
    return `Neighbouring hilltop green escape (${distStr})`;
  }
  if (pairKey === 'sultan-battery:tannirbhavi-beach') {
    return `Across the Gurupura river via ferry (${distStr})`;
  }

  // Shared category
  const sharedCategories = source.categories.filter((c) =>
    target.categories.includes(c),
  );

  if (sharedCategories.includes('coastal') && distanceMeters < 8000) {
    return `Nearby coastal stretch (${distStr})`;
  }

  if (sharedCategories.includes('religious')) {
    if (source.regionGroup === target.regionGroup) {
      return `Spiritual landmark in the same area (${distStr})`;
    }
    return `Historic place of worship (${distStr})`;
  }

  if (sharedCategories.includes('nature')) {
    return `Natural landscape nearby (${distStr})`;
  }

  if (sharedCategories.includes('history')) {
    return `Heritage site (${distStr})`;
  }

  if (source.regionGroup === target.regionGroup) {
    return `Located nearby in ${target.locality || 'the area'} (${distStr})`;
  }

  return `${distStr} away`;
}

/**
 * Recommends related attractions for a given destination.
 *
 * Ranking criteria:
 * - Proximity (Haversine formula): 0 to 50 points based on closeness.
 * - Category overlap: +30 points for primary category, +15 for other shared categories.
 * - Shared regional zone: +20 points.
 * - Distance penalty for very far places (> 20 km): reduces score.
 *
 * @param sourceAttractionId ID of the attraction being viewed.
 * @param limit Maximum number of suggestions to return (default 4).
 * @returns Sorted array of RelatedAttractionItem.
 */
export function getRelatedAttractions(
  sourceAttractionId: string,
  limit: number = 4,
): RelatedAttractionItem[] {
  const source = attractions.find((a) => a.id === sourceAttractionId);
  if (!source) return [];

  const candidates = attractions.filter((a) => a.id !== sourceAttractionId);

  const scored = candidates.map((candidate) => {
    const distanceMeters = computeDistanceMeters(
      source.coordinates,
      candidate.coordinates,
    );

    let score = 0;

    // 1. Proximity score (max 50 points)
    // Within 2km: 50 pts; 5km: 40 pts; 10km: 25 pts; 20km: 10 pts; >20km: 0 pts
    if (distanceMeters <= 2000) {
      score += 50 - (distanceMeters / 2000) * 10;
    } else if (distanceMeters <= 5000) {
      score += 40 - ((distanceMeters - 2000) / 3000) * 15;
    } else if (distanceMeters <= 10000) {
      score += 25 - ((distanceMeters - 5000) / 5000) * 15;
    } else if (distanceMeters <= 20000) {
      score += 10 - ((distanceMeters - 10000) / 10000) * 10;
    }

    // 2. Category matching (max 45 points)
    const primarySource = source.categories[0];
    const primaryCandidate = candidate.categories[0];
    if (primarySource && primarySource === primaryCandidate) {
      score += 30;
    }

    const sharedCount = source.categories.filter((c) =>
      candidate.categories.includes(c),
    ).length;
    score += sharedCount * 10;

    // 3. Shared regional group (+20 points)
    if (source.regionGroup && source.regionGroup === candidate.regionGroup) {
      score += 20;
    }

    // 4. Locality match (+15 points)
    if (
      source.locality &&
      candidate.locality &&
      source.locality.toLowerCase() === candidate.locality.toLowerCase()
    ) {
      score += 15;
    }

    // 5. Special sister pairs bonus (+40 points)
    const pairKey = [source.id, candidate.id].sort().join(':');
    if (
      pairKey === 'someshwara-beach:someshwara-temple' ||
      pairKey === 'tannirbhavi-beach:tannirbhavi-tree-park' ||
      pairKey === 'aloyseum-museum:st-aloysius-chapel' ||
      pairKey === 'kadri-manjunatha-temple:kadri-park' ||
      pairKey === 'sultan-battery:tannirbhavi-beach'
    ) {
      score += 40;
    }

    return {
      candidate,
      distanceMeters,
      score,
    };
  });

  // Sort by highest score, breaking ties by shortest distance
  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.distanceMeters - b.distanceMeters;
  });

  return scored.slice(0, limit).map(({ candidate, distanceMeters }) => ({
    attraction: candidate,
    distanceMeters,
    distanceFormatted: formatDistance(distanceMeters),
    relationshipReason: buildRelationshipReason(source, candidate, distanceMeters),
  }));
}
