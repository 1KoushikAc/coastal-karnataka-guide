// src/types/index.ts
// =============================================================================
// Coastal Karnataka Guide — Core Data Model Types
// =============================================================================
// Strict, minimal TypeScript types for the application data layer.
// Designed to be serialisable (JSON-safe) and portable to any platform.
// =============================================================================

// ---------------------------------------------------------------------------
// Geographic Coordinates
// Standard WGS-84 decimal degrees.
// ---------------------------------------------------------------------------

export interface Coordinates {
  latitude: number;   // e.g. 12.8876
  longitude: number;  // e.g. 74.8429
}

// ---------------------------------------------------------------------------
// Category / Interest
// A curated list of themes a traveller might be interested in.
// ---------------------------------------------------------------------------

export type Category =
  | 'history'
  | 'religious'
  | 'nature'
  | 'food'
  | 'architecture'
  | 'coastal'
  | 'culture';

// ---------------------------------------------------------------------------
// Geographic Scope & Regional Grouping (M11)
// ---------------------------------------------------------------------------

export type GeographicScope =
  | 'mangaluru-city'
  | 'greater-mangaluru'
  | 'nearby-day-trip';

export type RegionGroup =
  | 'northern-mangaluru'
  | 'central-mangaluru'
  | 'southern-mangaluru'
  | 'eastern-outskirts'
  | 'nearby-coastal'
  | 'nearby-western-ghats';

export type VerificationStatus =
  | 'founder-reviewed'
  | 'independently-verified'
  | 'pending-verification';

export type CatalogueCategory =
  | 'Beaches & Coastal Stretches'
  | 'Historic Temples'
  | 'Churches, Cathedrals & Mosques'
  | 'Heritage Landmarks, Museums & Cultural Quarters'
  | 'Parks, Nature Reserves, Dams & Viewpoints'
  | 'Nearby Day-Trip Destinations';

// ---------------------------------------------------------------------------
// ImageReference
// Standard reference for attraction photos and tour hero assets.
// Points to an abstract assetKey resolved by the platform asset registry.
// ---------------------------------------------------------------------------

export interface ImageReference {
  /** Identifier or relative path key for the asset (e.g. "placeholder-kadri-manjunatha-temple") */
  assetKey: string;
  /** Accessible description / caption */
  altText: string;
  /** True when using an identified temporary placeholder rather than verified production photo */
  isPlaceholder?: boolean;
}

// ---------------------------------------------------------------------------
// City
// Top-level geographic grouping. One city per data folder.
// ---------------------------------------------------------------------------

export interface City {
  id: string;          // e.g. "mangalore"
  name: string;        // e.g. "Mangalore"
  state: string;       // e.g. "Karnataka"
  country: string;     // e.g. "India"
  coordinates: Coordinates; // approximate city centre
}

export interface Destination {
  id: string;          // e.g. "mangalore"
  name: string;        // e.g. "Mangalore"
  state: string;       // e.g. "Karnataka"
  country: string;     // e.g. "India"
  tagline?: string;
  description: string;
  coordinates: Coordinates;
  attractionIds: string[];
  tourIds: string[];
  heroImage?: ImageReference;
}

// ---------------------------------------------------------------------------
// Admission / Budget
// ---------------------------------------------------------------------------

export interface AdmissionFee {
  isFree: boolean;
  currency?: string;   // e.g. "INR"
  amount?: number;     // 0 for free
  notes?: string;      // e.g. "Free public admission; voluntary donations"
}

// ---------------------------------------------------------------------------
// Attraction
// A physical location the traveller can visit.
// ---------------------------------------------------------------------------

export interface Attraction {
  id: string;                        // e.g. "kadri-temple"
  cityId: string;                    // foreign key → City.id / Destination.id
  name: string;
  alternateNames?: string[];         // Alternate or local language names (e.g. Tulu, Kannada)
  coordinates: Coordinates;
  categories: Category[];
  catalogueCategory?: CatalogueCategory; // 6 core guide categories
  subcategory?: string;              // Specific place subcategory (e.g. "Beach", "Temple", "Museum")
  geographicScope?: GeographicScope; // Distance / city boundary tier
  regionGroup?: RegionGroup;         // Sub-zonal regional cluster
  locality?: string;                 // Neighborhood or suburb (e.g. "Bolar", "Kadri")
  shortDescription: string;          // 1–2 sentences shown on the map card
  historicalSignificance?: string;   // Historical or cultural provenance context
  visitorHighlights?: string[];      // Bullet points of what to see or do
  bestVisitingTime?: string;         // Recommended time of day or season
  visitorTips?: string[];            // Practical advice for travelers
  safetyInfo?: string;               // Safety guidance or warnings (e.g. sea currents, rocks)
  estimatedVisitDurationMinutes: number;
  sources: string[];                 // URLs or book references for verification
  image: ImageReference;             // Photo or placeholder image reference
  admission?: AdmissionFee;          // Optional verified admission info
  verificationStatus?: VerificationStatus; // Founder-reviewed vs. independently verified
  distanceFromCityCenterKm?: number; // Approximate distance from Hampankatta
}

// ---------------------------------------------------------------------------
// Story
// The narration content delivered when a traveller arrives at an attraction.
// ---------------------------------------------------------------------------

export interface Story {
  id: string;                        // e.g. "kadri-temple-story"
  attractionId: string;              // foreign key → Attraction.id
  title: string;
  narrationText: string;             // full audio script — read aloud by the guide
  sources: string[];                 // URLs or references backing the facts
}

// ---------------------------------------------------------------------------
// TourStop
// One stop within a guided tour. Links a tour to an attraction + story.
// ---------------------------------------------------------------------------

export interface TourStop {
  id: string;
  attractionId: string;              // foreign key → Attraction.id
  order: number;                     // 1-based position in the tour
  triggerRadiusMeters: number;       // GPS proximity to auto-trigger the story
  storyId: string;                   // foreign key → Story.id
}

// ---------------------------------------------------------------------------
// Tour
// A curated, ordered sequence of stops around a theme.
// ---------------------------------------------------------------------------

export interface Tour {
  id: string;                        // e.g. "mangalore-heritage-walk"
  cityId: string;                    // foreign key → City.id
  name: string;
  description: string;
  category: Category;
  estimatedDurationMinutes: number;
  stops: TourStop[];
  heroImage?: ImageReference;        // Hero image for tour preview and cards
}
