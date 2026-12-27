// mobile/src/engine/discovery/search.ts
// =============================================================================
// M12: Smart Search Engine — Fast Local Offline Discovery
// =============================================================================
// Instantaneous case-insensitive, multi-token partial matching across:
// - Official names
// - Alternative & local names
// - Localities
// - Categories & subcategories
// - Highlights, tags, and significance keywords
// =============================================================================

import { attractions } from '@data/index';
import type { Attraction } from '@shared-types/index';
import { getStoryAvailability } from './stories';
import { getCollectionById } from './collections';
import { getZoneById } from './geo';
import type { SearchFilters, SearchResultItem } from './types';

/**
 * Normalises a query string by lowercasing and trimming punctuation.
 */
function normalise(str: string): string {
  return str.toLowerCase().trim().replace(/['".,\/#!$%\^&\*;:{}=\-_`~()]/g, ' ');
}

/**
 * Splits a string into alphanumeric search tokens.
 */
function tokenize(str: string): string[] {
  return normalise(str)
    .split(/\s+/)
    .filter((t) => t.length > 0);
}

/**
 * Computes match score and matched fields for an attraction against query tokens.
 */
function scoreAttraction(
  attraction: Attraction,
  rawQuery: string,
  tokens: string[],
): { score: number; matchedFields: string[] } {
  const normQuery = normalise(rawQuery);
  const normName = normalise(attraction.name);
  const matchedFields: string[] = [];
  let score = 0;

  // Exact full name match
  if (normName === normQuery) {
    score += 150;
    matchedFields.push('name (exact)');
  } else if (normName.startsWith(normQuery)) {
    score += 100;
    matchedFields.push('name (prefix)');
  } else if (normName.includes(normQuery)) {
    score += 80;
    matchedFields.push('name');
  }

  // Token matching across name
  const nameTokens = tokenize(attraction.name);
  const nameTokenHits = tokens.filter((t) =>
    nameTokens.some((nt) => nt.startsWith(t) || nt.includes(t)),
  ).length;
  if (nameTokenHits > 0 && !matchedFields.includes('name (exact)')) {
    score += nameTokenHits * 25;
    if (!matchedFields.some((f) => f.startsWith('name'))) {
      matchedFields.push('name');
    }
  }

  // Alternate names
  if (attraction.alternateNames && attraction.alternateNames.length > 0) {
    for (const alt of attraction.alternateNames) {
      const normAlt = normalise(alt);
      if (normAlt === normQuery) {
        score += 120;
        matchedFields.push(`alternative name: ${alt}`);
        break;
      } else if (normAlt.includes(normQuery)) {
        score += 70;
        matchedFields.push(`alternative name: ${alt}`);
        break;
      } else {
        const altTokens = tokenize(alt);
        const altHits = tokens.filter((t) =>
          altTokens.some((at) => at.startsWith(t) || at.includes(t)),
        ).length;
        if (altHits > 0) {
          score += altHits * 20;
          matchedFields.push(`alternative name: ${alt}`);
          break;
        }
      }
    }
  }

  // Locality matching
  if (attraction.locality) {
    const normLoc = normalise(attraction.locality);
    if (normLoc === normQuery || normLoc.includes(normQuery)) {
      score += 60;
      matchedFields.push(`locality: ${attraction.locality}`);
    } else {
      const locTokens = tokenize(attraction.locality);
      const locHits = tokens.filter((t) =>
        locTokens.some((lt) => lt.startsWith(t) || lt.includes(t)),
      ).length;
      if (locHits > 0) {
        score += locHits * 20;
        matchedFields.push(`locality: ${attraction.locality}`);
      }
    }
  }

  // Subcategory matching
  if (attraction.subcategory) {
    const normSub = normalise(attraction.subcategory);
    if (normSub.includes(normQuery)) {
      score += 45;
      matchedFields.push(`subcategory: ${attraction.subcategory}`);
    } else {
      const subTokens = tokenize(attraction.subcategory);
      const subHits = tokens.filter((t) =>
        subTokens.some((st) => st.startsWith(t) || st.includes(t)),
      ).length;
      if (subHits > 0) {
        score += subHits * 15;
        matchedFields.push(`subcategory: ${attraction.subcategory}`);
      }
    }
  }

  // Category matching
  for (const cat of attraction.categories) {
    const normCat = normalise(cat);
    if (normCat.includes(normQuery) || tokens.some((t) => normCat.includes(t))) {
      score += 30;
      matchedFields.push(`category: ${cat}`);
      break;
    }
  }

  // Highlights & significance keywords
  if (attraction.visitorHighlights && attraction.visitorHighlights.length > 0) {
    const allHighlights = attraction.visitorHighlights.join(' ');
    const hlTokens = tokenize(allHighlights);
    const hlHits = tokens.filter((t) =>
      hlTokens.some((ht) => ht.startsWith(t) || ht.includes(t)),
    ).length;
    if (hlHits > 0) {
      score += hlHits * 10;
      matchedFields.push('highlights');
    }
  }

  if (attraction.historicalSignificance) {
    const sigTokens = tokenize(attraction.historicalSignificance);
    const sigHits = tokens.filter((t) =>
      sigTokens.some((st) => st.startsWith(t) || st.includes(t)),
    ).length;
    if (sigHits > 0) {
      score += sigHits * 8;
      matchedFields.push('historical context');
    }
  }

  if (attraction.catalogueCategory) {
    const catTokens = tokenize(attraction.catalogueCategory);
    const catHits = tokens.filter((t) =>
      catTokens.some((ct) => ct.startsWith(t) || ct.includes(t)),
    ).length;
    if (catHits > 0) {
      score += catHits * 15;
      matchedFields.push('catalogue category');
    }
  }

  if (attraction.visitorTips && attraction.visitorTips.length > 0) {
    const allTips = attraction.visitorTips.join(' ');
    const tipTokens = tokenize(allTips);
    const tipHits = tokens.filter((t) =>
      tipTokens.some((tt) => tt.startsWith(t) || tt.includes(t)),
    ).length;
    if (tipHits > 0) {
      score += tipHits * 8;
      matchedFields.push('visitor tips');
    }
  }

  return { score, matchedFields };
}

/**
 * Searches and filters attractions locally and offline.
 *
 * @param query Search query text (e.g. "beach", "someshwara", "jain", "bunder").
 * @param filters Optional filters for collections, zones, categories, or story availability.
 * @returns Sorted array of search result items.
 */
export function searchAttractions(
  query: string = '',
  filters?: SearchFilters,
): SearchResultItem[] {
  let pool: Attraction[] = [...attractions];

  // 1. Filter by collection if requested
  if (filters?.collectionId) {
    const collection = getCollectionById(filters.collectionId);
    if (collection) {
      const allowedIds = new Set(collection.attractionIds);
      pool = pool.filter((a) => allowedIds.has(a.id));
    }
  }

  // 2. Filter by geographic zone if requested
  if (filters?.zoneId) {
    const zone = getZoneById(filters.zoneId);
    if (zone) {
      const allowedIds = new Set(zone.attractionIds);
      pool = pool.filter((a) => allowedIds.has(a.id));
    }
  }

  // 3. Filter by category if requested
  if (filters?.category) {
    pool = pool.filter((a) => a.categories.includes(filters.category!));
  }

  // 4. Filter by audio story availability
  if (filters?.hasAudioStoryOnly) {
    pool = pool.filter((a) => getStoryAvailability(a.id).hasStory);
  }

  const trimmedQuery = query.trim();

  // If no search query, return filtered pool with zero match score
  if (!trimmedQuery) {
    return pool.map((attraction) => ({
      attraction,
      matchScore: 0,
      matchedFields: [],
      storyInfo: getStoryAvailability(attraction.id),
    }));
  }

  const tokens = tokenize(trimmedQuery);
  if (tokens.length === 0) {
    return pool.map((attraction) => ({
      attraction,
      matchScore: 0,
      matchedFields: [],
      storyInfo: getStoryAvailability(attraction.id),
    }));
  }

  // Score each candidate
  const results: SearchResultItem[] = [];

  for (const attraction of pool) {
    const { score, matchedFields } = scoreAttraction(
      attraction,
      trimmedQuery,
      tokens,
    );
    if (score > 0) {
      results.push({
        attraction,
        matchScore: score,
        matchedFields,
        storyInfo: getStoryAvailability(attraction.id),
      });
    }
  }

  // Sort descending by score, breaking ties by name alphabetically
  results.sort((a, b) => {
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    return a.attraction.name.localeCompare(b.attraction.name);
  });

  return results;
}
