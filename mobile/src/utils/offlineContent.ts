// mobile/src/utils/offlineContent.ts
// =============================================================================
// M10: Offline Content Access Utilities
// =============================================================================
// All essential travel content is bundled in the app and available offline.
// These helpers make that contract explicit and testable.
// =============================================================================

import { attractions, stories, tours } from '@data/index';
import type { Attraction, Story, Tour } from '@shared-types/index';
import {
  POLITE_RESPONSES,
  USEFUL_TULU_EXPRESSIONS,
  SAFETY_BOUNDARY_REMINDER,
} from '../engine/safety/politeResponses';
import {
  SAFER_PLACE_GUIDELINES,
  SAFETY_GENERAL_DISCLAIMER,
} from '../engine/safety/saferPlaces';
import {
  VERIFIED_EMERGENCY_CONTACTS,
  EMERGENCY_IMMEDIATE_DANGER_NOTICE,
  EMERGENCY_NO_AUTODISPATCH_DISCLAIMER,
} from '../engine/safety/emergencyContacts';
import type {
  PoliteResponseItem,
  UsefulTuluExpression,
  SaferPlaceGuideline,
  EmergencyContact,
} from '../engine/safety/types';
import {
  searchAttractions,
  getDiscoveryCollections,
  getGeographicZones,
  getStoryAvailability,
  getRelatedAttractions,
  type SearchFilters,
  type SearchResultItem,
  type DiscoveryCollection,
  type GeographicZone,
  type StoryAvailabilityInfo,
  type RelatedAttractionItem,
} from '../engine/discovery';

export interface OfflinePhrases {
  politeResponses: PoliteResponseItem[];
  tuluExpressions: UsefulTuluExpression[];
  safetyReminder: string;
  boundaryReminder: string;
}

export interface OfflineSafetyInfo {
  saferPlaces: SaferPlaceGuideline[];
  emergencyContacts: EmergencyContact[];
  immediateNotice: string;
  noAutodispatchDisclaimer: string;
  generalDisclaimer: string;
}

/** Returns all Mangalore attractions from bundled data — no network required. */
export function getAllAttractionsOffline(): Attraction[] {
  return attractions.filter((a) => a.cityId === 'mangalore');
}

/** Returns all stories from bundled data — no network required. */
export function getAllStoriesOffline(): Story[] {
  return stories;
}

/** Returns all curated tours from bundled data — no network required. */
export function getAllToursOffline(): Tour[] {
  return tours;
}

/** Returns Tulu phrases and safety text from bundled data — no network required. */
export function getAllPhrasesOffline(): OfflinePhrases {
  return {
    politeResponses: POLITE_RESPONSES,
    tuluExpressions: USEFUL_TULU_EXPRESSIONS,
    safetyReminder: SAFETY_BOUNDARY_REMINDER,
    boundaryReminder: SAFETY_BOUNDARY_REMINDER,
  };
}

/** Returns safety guidance and emergency contacts from bundled data — no network required. */
export function getAllSafetyInfoOffline(): OfflineSafetyInfo {
  return {
    saferPlaces: SAFER_PLACE_GUIDELINES,
    emergencyContacts: VERIFIED_EMERGENCY_CONTACTS,
    immediateNotice: EMERGENCY_IMMEDIATE_DANGER_NOTICE,
    noAutodispatchDisclaimer: EMERGENCY_NO_AUTODISPATCH_DISCLAIMER,
    generalDisclaimer: SAFETY_GENERAL_DISCLAIMER,
  };
}

/** Searches and filters attractions locally and offline — no network required (M12). */
export function searchAttractionsOffline(
  query: string = '',
  filters?: SearchFilters,
): SearchResultItem[] {
  return searchAttractions(query, filters);
}

/** Returns the 8 curated discovery collections offline — no network required (M12). */
export function getDiscoveryCollectionsOffline(): readonly DiscoveryCollection[] {
  return getDiscoveryCollections();
}

/** Returns the 6 regional geographic zones offline — no network required (M12). */
export function getGeographicZonesOffline(): readonly GeographicZone[] {
  return getGeographicZones();
}

/** Returns story availability for an attraction offline — no network required (M12). */
export function getStoryAvailabilityOffline(
  attractionId: string,
): StoryAvailabilityInfo {
  return getStoryAvailability(attractionId);
}

/** Returns related attraction recommendations offline — no network required (M12). */
export function getRelatedAttractionsOffline(
  attractionId: string,
  limit?: number,
): RelatedAttractionItem[] {
  return getRelatedAttractions(attractionId, limit);
}

