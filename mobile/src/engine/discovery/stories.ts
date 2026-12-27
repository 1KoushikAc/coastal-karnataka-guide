// mobile/src/engine/discovery/stories.ts
// =============================================================================
// M12: Story-Aware Discovery — Audio & Content Status
// =============================================================================
// Distinguishes between attractions with completed narration stories
// (18 verified studio audio guides) vs destinations with verified editorial
// descriptions awaiting future voice recording.
// =============================================================================

import { stories } from '@data/index';
import type { Story } from '@shared-types/index';
import type { StoryAvailabilityInfo, StoryStatus } from './types';

// Fast index map for instant offline lookups
const STORY_BY_ATTRACTION_ID: ReadonlyMap<string, Story> = new Map(
  stories.map((s) => [s.attractionId, s]),
);

/**
 * Returns story availability information for an attraction.
 * Identifies whether an audio narration guide is ready or if it provides
 * an editorial overview only.
 */
export function getStoryAvailability(attractionId: string): StoryAvailabilityInfo {
  const story = STORY_BY_ATTRACTION_ID.get(attractionId);

  if (story) {
    const wordCount = story.narrationText.trim().split(/\s+/).length;
    const estimatedAudioSeconds = Math.round((wordCount / 130) * 60);

    return {
      attractionId,
      hasStory: true,
      status: 'completed' as StoryStatus,
      badgeLabel: 'Audio Guide',
      badgeIcon: '🎧',
      storyTitle: story.title,
      audioDurationSeconds: estimatedAudioSeconds,
    };
  }

  return {
    attractionId,
    hasStory: false,
    status: 'description_only' as StoryStatus,
    badgeLabel: 'Editorial Guide',
    badgeIcon: '📖',
  };
}

/**
 * Returns the story object for an attraction, if available.
 */
export function getStoryForAttraction(attractionId: string): Story | undefined {
  return STORY_BY_ATTRACTION_ID.get(attractionId);
}

/**
 * Returns the count of attractions with completed audio narration vs description only.
 */
export function getStoryCoverageSummary(): {
  readonly completedCount: number;
  readonly descriptionOnlyCount: number;
  readonly totalAttractions: number;
} {
  return {
    completedCount: STORY_BY_ATTRACTION_ID.size,
    descriptionOnlyCount: 52 - STORY_BY_ATTRACTION_ID.size,
    totalAttractions: 52,
  };
}
