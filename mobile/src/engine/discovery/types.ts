// mobile/src/engine/discovery/types.ts
// =============================================================================
// M12: Smart Discovery Engine — Type Definitions
// =============================================================================

import type { Attraction, Category, RegionGroup } from '@shared-types/index';

export type DiscoveryCollectionId =
  | 'beaches-coastal-escapes'
  | 'temples-spiritual-heritage'
  | 'churches-religious-heritage'
  | 'history-architecture'
  | 'nature-green-escapes'
  | 'sunset-photography-spots'
  | 'family-experiences'
  | 'nearby-day-trips';

export interface DiscoveryCollection {
  readonly id: DiscoveryCollectionId;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly icon: string;
  readonly category?: Category;
  readonly attractionIds: readonly string[];
}

export type GeographicZoneId = RegionGroup;

export interface GeographicZone {
  readonly id: GeographicZoneId;
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly icon: string;
  readonly attractionIds: readonly string[];
}

export type StoryStatus = 'completed' | 'description_only';

export interface StoryAvailabilityInfo {
  readonly attractionId: string;
  readonly hasStory: boolean;
  readonly status: StoryStatus;
  readonly badgeLabel: string;
  readonly badgeIcon: string;
  readonly storyTitle?: string;
  readonly audioDurationSeconds?: number;
}

export interface RelatedAttractionItem {
  readonly attraction: Attraction;
  readonly distanceMeters: number;
  readonly distanceFormatted: string;
  readonly relationshipReason: string;
}

export interface SearchFilters {
  readonly collectionId?: DiscoveryCollectionId;
  readonly zoneId?: GeographicZoneId;
  readonly category?: Category;
  readonly hasAudioStoryOnly?: boolean;
}

export interface SearchResultItem {
  readonly attraction: Attraction;
  readonly matchScore: number;
  readonly matchedFields: readonly string[];
  readonly storyInfo: StoryAvailabilityInfo;
}
