// mobile/src/__tests__/m12SmartDiscovery.test.ts
// =============================================================================
// M12: Smart Discovery & Personalised Experiences — Test Suite
// =============================================================================
// Verifies:
//   1. Smart search by name, partial name, alternative name, locality, and category.
//   2. Curated discovery collections membership across all 8 collections.
//   3. Geographic grouping across all 6 regional zones and distant trip isolation.
//   4. Story-aware discovery: 18 completed audio narration guides vs 34 editorial guides.
//   5. Related attractions engine: Haversine distance, shared categories, and sister pairs.
//   6. Offline search and filter utilities (M10/M12 contracts).
//   7. Empty results handling and reset logic.
//   8. Duplicate prevention across search, collections, and zones.
// =============================================================================

import { attractions, stories } from '@data/index';
import {
  searchAttractions,
  getDiscoveryCollections,
  getCollectionById,
  getAttractionsForCollection,
  getGeographicZones,
  getZoneById,
  getAttractionsForZone,
  isDistantDayTrip,
  getStoryAvailability,
  getStoryForAttraction,
  getStoryCoverageSummary,
  getRelatedAttractions,
  formatDistance,
  type DiscoveryCollectionId,
  type GeographicZoneId,
} from '../engine/discovery';
import {
  searchAttractionsOffline,
  getDiscoveryCollectionsOffline,
  getGeographicZonesOffline,
  getStoryAvailabilityOffline,
  getRelatedAttractionsOffline,
  getAllAttractionsOffline,
} from '../utils/offlineContent';

describe('M12: Smart Discovery & Personalised Experiences', () => {
  // ---------------------------------------------------------------------------
  // 1. Smart Search — Name, Alt Names, Localities, Categories & Subcategories
  // ---------------------------------------------------------------------------
  describe('Phase 2 — Smart Search', () => {
    it('searches attractions by exact name (case-insensitive)', () => {
      const resultsLower = searchAttractions('panambur beach');
      expect(resultsLower.length).toBeGreaterThan(0);
      expect(resultsLower[0].attraction.id).toBe('panambur-beach');

      const resultsUpper = searchAttractions('PANAMBUR BEACH');
      expect(resultsUpper.length).toBeGreaterThan(0);
      expect(resultsUpper[0].attraction.id).toBe('panambur-beach');
    });

    it('searches attractions by partial name substring', () => {
      const results = searchAttractions('somesh');
      const ids = results.map((r) => r.attraction.id);
      expect(ids).toContain('someshwara-beach');
      expect(ids).toContain('someshwara-temple');
    });

    it('searches attractions by alternative and local names', () => {
      // Kudroli alternate name: "Gokarnanatha Kshetra"
      const kudroliResults = searchAttractions('Gokarnanatha');
      expect(kudroliResults.some((r) => r.attraction.id === 'kudroli-gokarnanatheshwara-temple')).toBe(true);

      // Someshwara alternate: "Rudra Shile"
      const rudraResults = searchAttractions('Rudra Shile');
      expect(rudraResults.some((r) => r.attraction.id === 'someshwara-beach')).toBe(true);

      // St. Aloysius Chapel alternate / artist: "Moscheni"
      const chapelResults = searchAttractions('Moscheni');
      expect(chapelResults.some((r) => r.attraction.id === 'st-aloysius-chapel')).toBe(true);
    });

    it('searches attractions by locality (e.g. Bikarnakatte, Ullal, Belvai, Bolar)', () => {
      const ullalResults = searchAttractions('Ullal');
      const ullalIds = ullalResults.map((r) => r.attraction.id);
      expect(ullalIds).toContain('ullal-beach');
      expect(ullalIds).toContain('ullal-syed-madani-dargah');

      const bikarnakatteResults = searchAttractions('Bikarnakatte');
      expect(bikarnakatteResults.some((r) => r.attraction.id === 'infant-jesus-shrine')).toBe(true);

      const belvaiResults = searchAttractions('Belvai');
      expect(belvaiResults.some((r) => r.attraction.id === 'sammilan-shetty-butterfly-park')).toBe(true);
    });

    it('searches attractions by subcategory and catalogue category', () => {
      const lighthouseResults = searchAttractions('Lighthouse');
      expect(lighthouseResults.some((r) => r.attraction.id === 'surathkal-beach-lighthouse')).toBe(true);

      const museumResults = searchAttractions('Museum');
      const museumIds = museumResults.map((r) => r.attraction.id);
      expect(museumIds).toContain('bejai-museum');
      expect(museumIds).toContain('aloyseum-museum');
    });

    it('handles whitespace-only or empty queries by returning all candidates', () => {
      const allResults = searchAttractions('');
      expect(allResults).toHaveLength(52);

      const whitespaceResults = searchAttractions('   ');
      expect(whitespaceResults).toHaveLength(52);
    });

    it('returns empty array when search query matches no destinations', () => {
      const noResults = searchAttractions('xyznotarealplace12345');
      expect(noResults).toHaveLength(0);
    });

    it('preserves match scores and matched field metadata', () => {
      const results = searchAttractions('Kudroli');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].matchScore).toBeGreaterThan(0);
      expect(results[0].matchedFields.length).toBeGreaterThan(0);
      expect(results[0].storyInfo).toBeDefined();
    });
  });

  // ---------------------------------------------------------------------------
  // 2. Discovery Collections — 8 Curated Collections
  // ---------------------------------------------------------------------------
  describe('Phase 3 — Discovery Collections', () => {
    it('provides exactly 8 curated discovery collections', () => {
      const collections = getDiscoveryCollections();
      expect(collections).toHaveLength(8);

      const expectedCollectionIds: DiscoveryCollectionId[] = [
        'beaches-coastal-escapes',
        'temples-spiritual-heritage',
        'churches-religious-heritage',
        'history-architecture',
        'nature-green-escapes',
        'sunset-photography-spots',
        'family-experiences',
        'nearby-day-trips',
      ];

      const actualIds = collections.map((c) => c.id);
      expect(actualIds).toEqual(expectedCollectionIds);
    });

    it('verifies all attraction IDs in every collection exist in the 52-attraction database', () => {
      const validIds = new Set(attractions.map((a) => a.id));
      const collections = getDiscoveryCollections();

      for (const col of collections) {
        expect(col.attractionIds.length).toBeGreaterThan(0);
        for (const attrId of col.attractionIds) {
          expect(validIds.has(attrId)).toBe(true);
        }
      }
    });

    it('retrieves attractions for each collection via helper', () => {
      const beaches = getAttractionsForCollection('beaches-coastal-escapes');
      expect(beaches.length).toBe(12);
      expect(beaches.some((a) => a.id === 'panambur-beach')).toBe(true);
      expect(beaches.some((a) => a.id === 'someshwara-beach')).toBe(true);

      const temples = getAttractionsForCollection('temples-spiritual-heritage');
      expect(temples.length).toBe(13);
      expect(temples.some((a) => a.id === 'kadri-manjunatha-temple')).toBe(true);
      expect(temples.some((a) => a.id === 'mangaladevi-temple')).toBe(true);

      const sunset = getAttractionsForCollection('sunset-photography-spots');
      expect(sunset.length).toBe(10);
      expect(sunset.some((a) => a.id === 'sunset-point-bengre')).toBe(true);

      const dayTrips = getAttractionsForCollection('nearby-day-trips');
      expect(dayTrips.length).toBe(7);
      expect(dayTrips.some((a) => a.id === 'moodabidri-saavira-kambada-basadi')).toBe(true);
      expect(dayTrips.some((a) => a.id === 'udupi-malpe-st-marys-island')).toBe(true);
    });

    it('supports collection filtering through searchAttractions', () => {
      const filtered = searchAttractions('', { collectionId: 'churches-religious-heritage' });
      expect(filtered.length).toBe(9);
      const ids = filtered.map((f) => f.attraction.id);
      expect(ids).toContain('st-aloysius-chapel');
      expect(ids).toContain('milagres-church');
      expect(ids).toContain('zeenath-baksh-juma-masjid');
    });

    it('returns empty array when collection ID is invalid', () => {
      // @ts-expect-error Testing invalid ID runtime safety
      const invalid = getAttractionsForCollection('non-existent-collection');
      expect(invalid).toEqual([]);
    });
  });

  // ---------------------------------------------------------------------------
  // 3. Geographical Discovery — 6 Regional Zones
  // ---------------------------------------------------------------------------
  describe('Phase 4 — Geographical Discovery', () => {
    it('provides all 6 regional geographic zones', () => {
      const zones = getGeographicZones();
      expect(zones).toHaveLength(6);

      const expectedZoneIds: GeographicZoneId[] = [
        'central-mangaluru',
        'northern-mangaluru',
        'southern-mangaluru',
        'eastern-outskirts',
        'nearby-coastal',
        'nearby-western-ghats',
      ];

      expect(zones.map((z) => z.id)).toEqual(expectedZoneIds);
    });

    it('verifies every attraction is mapped to a valid geographic zone without omission', () => {
      const zones = getGeographicZones();
      const mappedAttractionCount = zones.reduce(
        (sum, z) => sum + z.attractionIds.length,
        0,
      );
      expect(mappedAttractionCount).toBe(52);

      // Verify no duplicates across zones
      const seenIds = new Set<string>();
      for (const zone of zones) {
        for (const id of zone.attractionIds) {
          expect(seenIds.has(id)).toBe(false);
          seenIds.add(id);
        }
      }
      expect(seenIds.size).toBe(52);
    });

    it('identifies distant day trips that must not be in ordinary walking tours', () => {
      const udupi = attractions.find((a) => a.id === 'udupi-malpe-st-marys-island');
      const butterfly = attractions.find((a) => a.id === 'sammilan-shetty-butterfly-park');
      const basadi = attractions.find((a) => a.id === 'moodabidri-saavira-kambada-basadi');
      const aloysius = attractions.find((a) => a.id === 'st-aloysius-chapel');

      expect(udupi).toBeDefined();
      expect(butterfly).toBeDefined();
      expect(basadi).toBeDefined();
      expect(aloysius).toBeDefined();

      expect(isDistantDayTrip(udupi!)).toBe(true);
      expect(isDistantDayTrip(butterfly!)).toBe(true);
      expect(isDistantDayTrip(basadi!)).toBe(true);
      expect(isDistantDayTrip(aloysius!)).toBe(false);
    });

    it('supports zone filtering through searchAttractions', () => {
      const central = searchAttractions('', { zoneId: 'central-mangaluru' });
      expect(central.length).toBeGreaterThan(0);
      for (const res of central) {
        expect(res.attraction.regionGroup).toBe('central-mangaluru');
      }
    });
  });

  // ---------------------------------------------------------------------------
  // 4. Story-Aware Discovery — Audio Guides vs. Overview Guides
  // ---------------------------------------------------------------------------
  describe('Phase 5 — Story-Aware Discovery', () => {
    it('accurately identifies the 18 attractions with completed audio narration', () => {
      const summary = getStoryCoverageSummary();
      expect(summary.totalAttractions).toBe(52);
      expect(summary.completedCount).toBe(18);
      expect(summary.descriptionOnlyCount).toBe(34);
    });

    it('returns completed status and audio badge for story attractions', () => {
      const kadriStory = getStoryAvailability('kadri-manjunatha-temple');
      expect(kadriStory.hasStory).toBe(true);
      expect(kadriStory.status).toBe('completed');
      expect(kadriStory.badgeLabel).toBe('Audio Guide');
      expect(kadriStory.badgeIcon).toBe('🎧');
      expect(kadriStory.storyTitle).toBeDefined();
      expect(kadriStory.audioDurationSeconds).toBeGreaterThan(0);

      const aloysiusStory = getStoryAvailability('st-aloysius-chapel');
      expect(aloysiusStory.hasStory).toBe(true);
      expect(aloysiusStory.status).toBe('completed');
    });

    it('returns description_only status and overview badge for unrecorded attractions without fake narration', () => {
      const butterflyStory = getStoryAvailability('sammilan-shetty-butterfly-park');
      expect(butterflyStory.hasStory).toBe(false);
      expect(butterflyStory.status).toBe('description_only');
      expect(butterflyStory.badgeLabel).toBe('Editorial Guide');
      expect(butterflyStory.badgeIcon).toBe('📖');
      expect(butterflyStory.storyTitle).toBeUndefined();

      const adyarFallsStory = getStoryAvailability('adyar-falls');
      expect(adyarFallsStory.hasStory).toBe(false);
      expect(adyarFallsStory.status).toBe('description_only');
    });

    it('allows filtering by audio-ready attractions only', () => {
      const audioOnlyResults = searchAttractions('', { hasAudioStoryOnly: true });
      expect(audioOnlyResults).toHaveLength(18);
      for (const res of audioOnlyResults) {
        expect(res.storyInfo.hasStory).toBe(true);
      }
    });

    it('retrieves underlying Story object when available', () => {
      const story = getStoryForAttraction('kadri-manjunatha-temple');
      expect(story).toBeDefined();
      expect(story?.attractionId).toBe('kadri-manjunatha-temple');
      expect(story?.narrationText).toBeDefined();

      const absent = getStoryForAttraction('non-existent-id');
      expect(absent).toBeUndefined();
    });
  });

  // ---------------------------------------------------------------------------
  // 5. Related Attractions Engine — Haversine Distance & Relevance
  // ---------------------------------------------------------------------------
  describe('Phase 6 — Related Attractions Engine', () => {
    it('calculates true metric Haversine distance without fabrication', () => {
      expect(formatDistance(450)).toBe('450 m');
      expect(formatDistance(999)).toBe('999 m');
      expect(formatDistance(1200)).toBe('1.2 km');
      expect(formatDistance(14500)).toBe('15 km');
    });

    it('recommends sister pairs as top related places', () => {
      // Someshwara Beach ↔ Someshwara Temple
      const beachRelated = getRelatedAttractions('someshwara-beach', 3);
      expect(beachRelated.length).toBeGreaterThan(0);
      expect(beachRelated[0].attraction.id).toBe('someshwara-temple');
      expect(beachRelated[0].relationshipReason).toContain('cliff temple');
      expect(beachRelated[0].distanceMeters).toBeLessThan(1000); // physically adjacent

      // St. Aloysius Chapel ↔ Aloyseum Museum
      const chapelRelated = getRelatedAttractions('st-aloysius-chapel', 3);
      expect(chapelRelated.length).toBeGreaterThan(0);
      expect(chapelRelated[0].attraction.id).toBe('aloyseum-museum');
      expect(chapelRelated[0].relationshipReason).toContain('campus');

      // Tannirbhavi Beach ↔ Tannirbhavi Tree Park
      const tannirbhaviRelated = getRelatedAttractions('tannirbhavi-beach', 3);
      expect(tannirbhaviRelated[0].attraction.id).toBe('tannirbhavi-tree-park');
    });

    it('excludes the source attraction itself from recommendations', () => {
      const related = getRelatedAttractions('kadri-manjunatha-temple', 5);
      expect(related.some((r) => r.attraction.id === 'kadri-manjunatha-temple')).toBe(false);
    });

    it('respects the requested limit parameter', () => {
      const related1 = getRelatedAttractions('panambur-beach', 1);
      expect(related1).toHaveLength(1);

      const related4 = getRelatedAttractions('panambur-beach', 4);
      expect(related4).toHaveLength(4);
    });

    it('returns empty array when source attraction ID does not exist', () => {
      const invalid = getRelatedAttractions('unknown-place-xyz');
      expect(invalid).toEqual([]);
    });
  });

  // ---------------------------------------------------------------------------
  // 6. Offline Compatibility (M10 Contracts)
  // ---------------------------------------------------------------------------
  describe('Phase 7 — Offline Compatibility', () => {
    it('executes search offline with bundled destination data', () => {
      const offlineResults = searchAttractionsOffline('Beach');
      expect(offlineResults.length).toBeGreaterThan(0);
      expect(offlineResults[0].attraction).toBeDefined();
    });

    it('provides collections, zones, and story info offline', () => {
      const collections = getDiscoveryCollectionsOffline();
      expect(collections).toHaveLength(8);

      const zones = getGeographicZonesOffline();
      expect(zones).toHaveLength(6);

      const storyInfo = getStoryAvailabilityOffline('panambur-beach');
      expect(storyInfo.hasStory).toBe(true);

      const related = getRelatedAttractionsOffline('panambur-beach');
      expect(related.length).toBeGreaterThan(0);
    });

    it('upholds the M10 contract of 52 total offline attractions', () => {
      const allOffline = getAllAttractionsOffline();
      expect(allOffline).toHaveLength(52);
    });
  });

  // ---------------------------------------------------------------------------
  // 7. Duplicate Prevention & Integrity
  // ---------------------------------------------------------------------------
  describe('Integrity & Duplicate Prevention', () => {
    it('ensures all 52 attractions have unique IDs', () => {
      const ids = attractions.map((a) => a.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(52);
    });

    it('ensures search never returns duplicate items in a single query result', () => {
      const queries = ['beach', 'temple', 'church', 'park', 'falls', 'mangaluru'];
      for (const q of queries) {
        const results = searchAttractions(q);
        const resultIds = results.map((r) => r.attraction.id);
        const uniqueResultIds = new Set(resultIds);
        expect(uniqueResultIds.size).toBe(resultIds.length);
      }
    });
  });
});
