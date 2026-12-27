// mobile/src/engine/discovery/detail.ts
// =============================================================================
// M13.1: Destination Detail Resolver — Pure Offline View-Model Builder
// =============================================================================
// Resolves an Attraction by ID and prepares verified metadata, story preview
// state, tour stop linkage, verification distinction, and related destinations.
// Strictly preserves existing data without inventing missing fields.
// =============================================================================

import { attractions, tours } from '@data/index';
import type {
  Attraction,
  GeographicScope,
  RegionGroup,
  Story,
  VerificationStatus,
} from '@shared-types/index';
import { getAllPersonalizedPlans } from '../planner/registry';
import { getRelatedAttractions } from './related';
import { getStoryForAttraction } from './stories';
import type { RelatedAttractionItem } from './types';

export interface VerificationBadgeInfo {
  readonly status: VerificationStatus;
  readonly label: string;
  readonly description: string;
  readonly tone: 'verified' | 'reviewed' | 'pending';
}

export interface StoryTourContext {
  readonly tourId: string;
  readonly tourName: string;
  readonly stopIndex: number;
}

export interface AttractionDetailData {
  readonly attraction: Attraction;
  readonly story: Story | null;
  readonly storyParagraphs: readonly string[];
  readonly storyPreview: string | null;
  readonly tourContext: StoryTourContext | null;
  readonly relatedAttractions: readonly RelatedAttractionItem[];
  readonly verification: VerificationBadgeInfo;
  readonly geographicScopeLabel: string | null;
  readonly regionGroupLabel: string | null;
  readonly distanceLabel: string | null;
  readonly admissionSummary: string | null;
  readonly admissionNotes: string | null;
  readonly alternateNamesText: string | null;
  readonly historicalSignificance: string | null;
  readonly visitorHighlights: readonly string[];
  readonly bestVisitingTime: string | null;
  readonly visitorTips: readonly string[];
  readonly safetyInfo: string | null;
}

const GEOGRAPHIC_SCOPE_LABELS: Record<GeographicScope, string> = {
  'mangaluru-city': 'Mangaluru City Limits',
  'greater-mangaluru': 'Greater Mangaluru Region',
  'nearby-day-trip': 'Nearby Day-Trip Destination',
};

const REGION_GROUP_LABELS: Record<RegionGroup, string> = {
  'central-mangaluru': 'Central Mangaluru',
  'northern-mangaluru': 'Northern Mangaluru',
  'southern-mangaluru': 'Southern Mangaluru',
  'eastern-outskirts': 'Eastern Outskirts',
  'nearby-coastal': 'Nearby Coastal Belt',
  'nearby-western-ghats': 'Nearby Western Ghats & Foothills',
};

function cleanOptionalText(value?: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.startsWith('[PLACEHOLDER') || trimmed.startsWith('[placeholder')) {
    return null;
  }
  return trimmed;
}

function cleanStringList(items?: readonly string[] | null): readonly string[] {
  if (!items || items.length === 0) return [];
  return items
    .map((item) => item.trim())
    .filter((item) => item.length > 0 && !item.startsWith('[PLACEHOLDER') && !item.startsWith('[placeholder'));
}

export function formatGeographicScope(scope?: GeographicScope): string | null {
  if (!scope) return null;
  return GEOGRAPHIC_SCOPE_LABELS[scope] ?? null;
}

export function formatRegionGroup(regionGroup?: RegionGroup): string | null {
  if (!regionGroup) return null;
  return REGION_GROUP_LABELS[regionGroup] ?? null;
}

/**
 * Formats verification status, clearly distinguishing founder-reviewed entries
 * from independently verified entries and pending items.
 */
export function formatVerificationBadge(
  status?: VerificationStatus,
): VerificationBadgeInfo {
  if (status === 'independently-verified') {
    return {
      status: 'independently-verified',
      label: 'Independently Verified',
      description:
        'Coordinates, historical notes, and visitor details have been cross-checked against independent public sources.',
      tone: 'verified',
    };
  }

  if (status === 'founder-reviewed') {
    return {
      status: 'founder-reviewed',
      label: 'Founder Reviewed',
      description:
        'Listing details and location context were personally reviewed by the Histacharya team from verified regional guides.',
      tone: 'reviewed',
    };
  }

  return {
    status: 'pending-verification',
    label: 'Pending Verification',
    description:
      'Details are recorded from preliminary local notes and await full verification.',
    tone: 'pending',
  };
}

/**
 * Finds whether this attraction appears as a stop inside an existing curated
 * or persisted custom tour so StopStory can be launched safely.
 */
export function findStoryTourContext(attractionId: string): StoryTourContext | null {
  for (const tour of tours) {
    const stopIndex = tour.stops.findIndex((s) => s.attractionId === attractionId);
    if (stopIndex >= 0) {
      return {
        tourId: tour.id,
        tourName: tour.name,
        stopIndex,
      };
    }
  }

  const personalizedPlans = getAllPersonalizedPlans();
  for (const plan of personalizedPlans) {
    const tour = plan.generatedTour;
    if (!tour) continue;
    const stopIndex = tour.stops.findIndex((s) => s.attractionId === attractionId);
    if (stopIndex >= 0) {
      return {
        tourId: tour.id,
        tourName: tour.name,
        stopIndex,
      };
    }
  }

  return null;
}

/**
 * Builds the complete detail data model for a given attraction ID.
 * Returns null if the attractionId is missing or cannot be found.
 */
export function resolveAttractionDetail(
  attractionId?: string | null,
  attractionCatalog: readonly Attraction[] = attractions,
): AttractionDetailData | null {
  if (!attractionId || typeof attractionId !== 'string') {
    return null;
  }

  const trimmedId = attractionId.trim();
  if (!trimmedId) {
    return null;
  }

  const attraction = attractionCatalog.find((a) => a.id === trimmedId);
  if (!attraction) {
    return null;
  }

  const rawStory = getStoryForAttraction(attraction.id) ?? null;
  const cleanNarration = cleanOptionalText(rawStory?.narrationText);
  const story = rawStory && cleanNarration ? rawStory : null;
  const storyParagraphs = cleanNarration
    ? cleanNarration
        .split('\n\n')
        .map((p) => p.trim())
        .filter((p) => p.length > 0)
    : [];
  const storyPreview = storyParagraphs.length > 0 ? storyParagraphs[0] : null;

  const tourContext = story ? findStoryTourContext(attraction.id) : null;
  const relatedAttractions = getRelatedAttractions(attraction.id, 4);

  const alternateNames = cleanStringList(attraction.alternateNames);
  const alternateNamesText =
    alternateNames.length > 0 ? alternateNames.join(' · ') : null;

  const distanceVal = attraction.distanceFromCityCenterKm;
  const distanceLabel =
    typeof distanceVal === 'number' && !Number.isNaN(distanceVal)
      ? distanceVal === 0
        ? 'Central Mangaluru (0 km)'
        : `~${distanceVal} km from city centre`
      : null;

  let admissionSummary: string | null = null;
  let admissionNotes: string | null = null;
  if (attraction.admission) {
    if (attraction.admission.isFree) {
      admissionSummary = 'Free Admission';
    } else if (
      typeof attraction.admission.amount === 'number' &&
      attraction.admission.amount > 0
    ) {
      const currency = attraction.admission.currency?.trim() || 'INR';
      admissionSummary = `${currency === 'INR' ? '₹' : `${currency} `}${attraction.admission.amount}`;
    } else {
      admissionSummary = 'Admission Applicable';
    }
    admissionNotes = cleanOptionalText(attraction.admission.notes);
  }

  return {
    attraction,
    story,
    storyParagraphs,
    storyPreview,
    tourContext,
    relatedAttractions,
    verification: formatVerificationBadge(attraction.verificationStatus),
    geographicScopeLabel: formatGeographicScope(attraction.geographicScope),
    regionGroupLabel: formatRegionGroup(attraction.regionGroup),
    distanceLabel,
    admissionSummary,
    admissionNotes,
    alternateNamesText,
    historicalSignificance: cleanOptionalText(attraction.historicalSignificance),
    visitorHighlights: cleanStringList(attraction.visitorHighlights),
    bestVisitingTime: cleanOptionalText(attraction.bestVisitingTime),
    visitorTips: cleanStringList(attraction.visitorTips),
    safetyInfo: cleanOptionalText(attraction.safetyInfo),
  };
}
