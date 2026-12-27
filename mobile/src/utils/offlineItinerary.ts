// mobile/src/utils/offlineItinerary.ts
// =============================================================================
// M10: Offline Itinerary Access with Graceful Error Recovery
// =============================================================================
// Wraps loadPlansFromStorage with a user-friendly error boundary.
// Corrupted or unreadable storage never crashes the app.
// =============================================================================

import {
  loadPlansFromStorage,
  getStorageCorruptionErrorMessage,
} from '../engine/planner/storage';
import type { PersonalizedPlanResult } from '../engine/planner/types';

export interface ItineraryLoadResult {
  plans: PersonalizedPlanResult[];
  error: string | null;
}

/**
 * Loads saved itineraries from AsyncStorage with graceful corruption recovery.
 * Always returns a result — never throws.
 */
export async function loadItinerariesWithFallback(): Promise<ItineraryLoadResult> {
  try {
    const plans = await loadPlansFromStorage();
    return { plans, error: null };
  } catch (err) {
    console.warn('[OfflineItinerary] Failed to load itineraries:', err);
    return {
      plans: [],
      error: getStorageCorruptionErrorMessage(),
    };
  }
}
