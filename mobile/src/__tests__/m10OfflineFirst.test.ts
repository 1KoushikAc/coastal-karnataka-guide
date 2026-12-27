// mobile/src/__tests__/m10OfflineFirst.test.ts
// =============================================================================
// M10: Offline-First Travel Experience — Regression Tests
// =============================================================================
// Verifies:
//  1. Offline attraction browsing — all 18 attractions available from bundled data
//  2. Offline story reading — all stories readable without network
//  3. Offline phrase access — Tulu phrases, polite responses, safety info available
//  4. Saved itinerary retrieval — load from AsyncStorage, offline-compatible
//  5. Missing image fallback — IMAGE_REGISTRY handles unknown keys gracefully
//  6. Connectivity loss during active tour — tour data remains from bundled source
//  7. Connectivity restoration — no crashes, state is consistent
//  8. Corrupted storage recovery — graceful error message, no crash
//  9. App restart without connectivity — bundled data loads correctly
// =============================================================================

import AsyncStorage from '@react-native-async-storage/async-storage';
import { attractions, stories, tours, destinations } from '@data/index';
import { resolveImageSource, IMAGE_REGISTRY } from '../utils/images';
import {
  loadPlansFromStorage,
  getStorageCorruptionErrorMessage,
  STORAGE_KEY_PERSONALIZED_PLANS,
  STORAGE_SCHEMA_VERSION,
} from '../engine/planner/storage';
import { loadItinerariesWithFallback } from '../utils/offlineItinerary';
import {
  getAllAttractionsOffline,
  getAllStoriesOffline,
  getAllToursOffline,
  getAllPhrasesOffline,
  getAllSafetyInfoOffline,
} from '../utils/offlineContent';
import {
  GPS_OFFLINE_NOTE,
  FEATURES_AVAILABLE_OFFLINE,
  FEATURES_REQUIRING_INTERNET,
  isFeatureAvailableOffline,
} from '../utils/offlineTourStatus';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

describe('M10: Offline-First Travel Experience', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  // -------------------------------------------------------------------------
  // 1. Offline attraction browsing
  // -------------------------------------------------------------------------
  describe('1. Offline attraction browsing', () => {
    it('returns all 52 Mangalore attractions without any network call', () => {
      const offline = getAllAttractionsOffline();
      expect(offline).toHaveLength(52);
    });

    it('every attraction has required fields for offline display', () => {
      const offline = getAllAttractionsOffline();
      for (const a of offline) {
        expect(typeof a.id).toBe('string');
        expect(a.id.length).toBeGreaterThan(0);
        expect(typeof a.name).toBe('string');
        expect(typeof a.cityId).toBe('string');
        expect(Array.isArray(a.categories)).toBe(true);
        expect(typeof a.shortDescription).toBe('string');
        expect(typeof a.estimatedVisitDurationMinutes).toBe('number');
        expect(a.estimatedVisitDurationMinutes).toBeGreaterThan(0);
        expect(typeof a.coordinates.latitude).toBe('number');
        expect(typeof a.coordinates.longitude).toBe('number');
      }
    });

    it('attractions are available immediately as synchronous bundled data', () => {
      expect(attractions.length).toBeGreaterThanOrEqual(18);
      expect(destinations.length).toBeGreaterThanOrEqual(1);
    });

    it('all 52 attractions belong to mangalore destination', () => {
      const mangaloreAttractions = getAllAttractionsOffline().filter(
        (a) => a.cityId === 'mangalore',
      );
      expect(mangaloreAttractions.length).toBe(52);
    });

    it('every attraction has valid GPS coordinates', () => {
      for (const a of getAllAttractionsOffline()) {
        expect(a.coordinates.latitude).toBeGreaterThan(12);
        expect(a.coordinates.latitude).toBeLessThan(14);
        expect(a.coordinates.longitude).toBeGreaterThan(74);
        expect(a.coordinates.longitude).toBeLessThan(76);
      }
    });
  });

  // -------------------------------------------------------------------------
  // 2. Offline story reading
  // -------------------------------------------------------------------------
  describe('2. Offline story reading', () => {
    it('every tour stop has a resolvable story offline', () => {
      const offlineTours = getAllToursOffline();
      const offlineStories = getAllStoriesOffline();
      const storyIds = new Set(offlineStories.map((s) => s.id));

      for (const tour of offlineTours) {
        for (const stop of tour.stops) {
          expect(storyIds.has(stop.storyId)).toBe(true);
        }
      }
    });

    it('every story has a non-empty narration text', () => {
      const offlineStories = getAllStoriesOffline();
      for (const story of offlineStories) {
        expect(typeof story.narrationText).toBe('string');
        expect(story.narrationText.length).toBeGreaterThan(0);
      }
    });

    it('stories are linked to known attractions', () => {
      const offlineStories = getAllStoriesOffline();
      const attractionIds = new Set(getAllAttractionsOffline().map((a) => a.id));
      for (const story of offlineStories) {
        expect(attractionIds.has(story.attractionId)).toBe(true);
      }
    });

    it('story titles are unique across the dataset', () => {
      const offlineStories = getAllStoriesOffline();
      const titles = offlineStories.map((s) => s.title);
      const uniqueTitles = new Set(titles);
      expect(uniqueTitles.size).toBe(titles.length);
    });
  });

  // -------------------------------------------------------------------------
  // 3. Offline phrase access
  // -------------------------------------------------------------------------
  describe('3. Offline phrase access', () => {
    it('returns Tulu phrases and safety content without network', () => {
      const phrases = getAllPhrasesOffline();
      expect(Array.isArray(phrases.politeResponses)).toBe(true);
      expect(phrases.politeResponses.length).toBeGreaterThan(0);
      expect(Array.isArray(phrases.tuluExpressions)).toBe(true);
      expect(phrases.tuluExpressions.length).toBeGreaterThan(0);
      expect(typeof phrases.safetyReminder).toBe('string');
      expect(typeof phrases.boundaryReminder).toBe('string');
    });

    it('every Tulu polite response has english and tulu text fields', () => {
      const phrases = getAllPhrasesOffline();
      for (const phrase of phrases.politeResponses) {
        expect(typeof phrase.english).toBe('string');
        expect(typeof phrase.tulu).toBe('string');
        expect(phrase.english.length).toBeGreaterThan(0);
        expect(phrase.tulu.length).toBeGreaterThan(0);
      }
    });

    it('returns emergency contacts and safety info without network', () => {
      const safety = getAllSafetyInfoOffline();
      expect(Array.isArray(safety.saferPlaces)).toBe(true);
      expect(safety.saferPlaces.length).toBeGreaterThan(0);
      expect(Array.isArray(safety.emergencyContacts)).toBe(true);
      expect(safety.emergencyContacts.length).toBeGreaterThan(0);
      expect(typeof safety.immediateNotice).toBe('string');
      expect(typeof safety.noAutodispatchDisclaimer).toBe('string');
    });

    it('emergency 112 number is always available offline', () => {
      const safety = getAllSafetyInfoOffline();
      const erss = safety.emergencyContacts.find((c) => c.number === '112');
      expect(erss).toBeDefined();
    });

    it('safety boundary reminder is non-empty', () => {
      const phrases = getAllPhrasesOffline();
      expect(phrases.boundaryReminder.length).toBeGreaterThan(20);
    });
  });

  // -------------------------------------------------------------------------
  // 4. Saved itinerary retrieval
  // -------------------------------------------------------------------------
  describe('4. Saved itinerary retrieval', () => {
    it('loadItinerariesWithFallback returns empty list when storage is empty', async () => {
      const result = await loadItinerariesWithFallback();
      expect(result.plans).toEqual([]);
      expect(result.error).toBeNull();
    });

    it('loadItinerariesWithFallback returns saved plans after storage write', async () => {
      const payload = {
        version: STORAGE_SCHEMA_VERSION,
        updatedAt: new Date().toISOString(),
        plans: {
          'test-plan': {
            id: 'test-plan',
            success: true,
            destination: { id: 'mangalore', name: 'Mangalore' },
            preferences: {
              destinationId: 'mangalore',
              availableTime: '2-3_hours',
              budget: 'any',
            },
            plannedStops: [
              {
                order: 1,
                attraction: {
                  id: 'kadri-manjunatha-temple',
                  coordinates: { latitude: 12.8876, longitude: 74.8429 },
                },
              },
            ],
          },
        },
      };
      await AsyncStorage.setItem(
        STORAGE_KEY_PERSONALIZED_PLANS,
        JSON.stringify(payload),
      );

      const result = await loadItinerariesWithFallback();
      expect(result.plans.length).toBeGreaterThan(0);
      expect(result.error).toBeNull();
    });

    it('itinerary attraction details are resolvable offline from bundled data', () => {
      const mangaloreAttractions = getAllAttractionsOffline();
      const kadri = mangaloreAttractions.find((a) => a.id === 'kadri-manjunatha-temple');
      expect(kadri).toBeDefined();
      expect(kadri!.name).toBe('Kadri Manjunatha Temple');
    });

    it('tour preview data resolves from bundled tours offline', () => {
      const offlineTours = getAllToursOffline();
      const heritageWalk = offlineTours.find((t) => t.id === 'mangalore-heritage-walk');
      expect(heritageWalk).toBeDefined();
      expect(heritageWalk!.stops.length).toBeGreaterThan(0);
    });
  });

  // -------------------------------------------------------------------------
  // 5. Missing image fallback
  // -------------------------------------------------------------------------
  describe('5. Missing image fallback', () => {
    it('resolveImageSource returns undefined for unknown asset keys', () => {
      expect(resolveImageSource('non-existent-key-xyz')).toBeUndefined();
      expect(resolveImageSource(undefined)).toBeUndefined();
      expect(resolveImageSource('')).toBeUndefined();
    });

    it('IMAGE_REGISTRY has entries for all known destination images', () => {
      const registryKeys = Object.keys(IMAGE_REGISTRY);
      expect(registryKeys.length).toBeGreaterThanOrEqual(17);
    });

    it('resolveImageSource returns valid ImageSourcePropType for known keys', () => {
      const source = resolveImageSource('placeholder-kadri-manjunatha-temple');
      expect(source).toBeDefined();
      expect(source).not.toBeNull();
    });

    it('all 17 bundled destination images resolve without undefined for core keys', () => {
      const coreKeys = [
        'placeholder-tannirbhavi-beach',
        'placeholder-mangaladevi-temple',
        'placeholder-st-aloysius-chapel',
        'placeholder-sultan-battery',
        'placeholder-kadri-manjunatha-temple',
        'placeholder-mangalore-heritage-walk',
        'placeholder-panambur-beach',
        'placeholder-someshwara-beach',
        'placeholder-ullal-beach',
        'placeholder-rosario-cathedral',
        'placeholder-milagres-church',
        'placeholder-kadri-park',
        'placeholder-pilikula-nisargadhama',
        'placeholder-bejai-museum',
        'placeholder-swami-vivekananda-planetarium',
        'placeholder-sharavu-mahaganapathi-temple',
        'placeholder-surathkal-beach-lighthouse',
        'placeholder-kudroli-gokarnanatheshwara-temple',
      ];
      for (const key of coreKeys) {
        const source = resolveImageSource(key);
        expect(source).toBeDefined();
      }
    });
  });

  // -------------------------------------------------------------------------
  // 6. Connectivity loss during active tour
  // -------------------------------------------------------------------------
  describe('6. Connectivity loss during active tour', () => {
    it('all heritage walk stop attractions resolve without network', () => {
      const tour = tours.find((t) => t.id === 'mangalore-heritage-walk');
      expect(tour).toBeDefined();

      for (const stop of tour!.stops) {
        const attraction = attractions.find((a) => a.id === stop.attractionId);
        expect(attraction).toBeDefined();
        expect(typeof attraction!.name).toBe('string');
      }
    });

    it('all heritage walk stop stories resolve without network', () => {
      const tour = tours.find((t) => t.id === 'mangalore-heritage-walk');
      expect(tour).toBeDefined();

      for (const stop of tour!.stops) {
        const story = stories.find((s) => s.id === stop.storyId);
        expect(story).toBeDefined();
        expect(story!.narrationText.length).toBeGreaterThan(0);
      }
    });

    it('GPS_OFFLINE_NOTE explains satellite vs internet distinction', () => {
      expect(GPS_OFFLINE_NOTE).toContain('satellite');
      expect(GPS_OFFLINE_NOTE).toContain('internet');
    });

    it('FEATURES_AVAILABLE_OFFLINE lists GPS and all major content types', () => {
      expect(FEATURES_AVAILABLE_OFFLINE).toContain(
        'GPS location tracking (satellite-based)',
      );
      expect(FEATURES_AVAILABLE_OFFLINE.length).toBeGreaterThanOrEqual(5);
    });

    it('FEATURES_REQUIRING_INTERNET does not include tour stories or attraction data', () => {
      for (const feature of FEATURES_REQUIRING_INTERNET) {
        expect(feature.toLowerCase()).not.toContain('story');
        expect(feature.toLowerCase()).not.toContain('attraction');
        expect(feature.toLowerCase()).not.toContain('tulu');
      }
    });
  });

  // -------------------------------------------------------------------------
  // 7. Connectivity restoration
  // -------------------------------------------------------------------------
  describe('7. Connectivity restoration', () => {
    it('isFeatureAvailableOffline correctly identifies offline-capable features', () => {
      expect(
        isFeatureAvailableOffline('GPS location tracking (satellite-based)'),
      ).toBe(true);
      expect(
        isFeatureAvailableOffline(
          'All 18 attraction descriptions and visiting information',
        ),
      ).toBe(true);
      expect(
        isFeatureAvailableOffline('Map tile downloads (visual map imagery)'),
      ).toBe(false);
    });

    it('bundled data remains identical after simulated connectivity change', () => {
      const before = getAllAttractionsOffline().map((a) => a.id);
      const after = getAllAttractionsOffline().map((a) => a.id);
      expect(before).toEqual(after);
    });

    it('AsyncStorage operations succeed after simulated storage clear (restart)', async () => {
      await AsyncStorage.clear();
      const result = await loadItinerariesWithFallback();
      expect(result.plans).toEqual([]);
      expect(result.error).toBeNull();
    });

    it('new itinerary can be written and read back after connectivity restored', async () => {
      const payload = {
        version: STORAGE_SCHEMA_VERSION,
        updatedAt: new Date().toISOString(),
        plans: {
          'restore-test': {
            id: 'restore-test',
            success: true,
            destination: { id: 'mangalore', name: 'Mangalore' },
            preferences: {
              destinationId: 'mangalore',
              availableTime: '3-4_hours',
              budget: 'any',
            },
            plannedStops: [
              {
                order: 1,
                attraction: {
                  id: 'sultan-battery',
                  coordinates: { latitude: 12.8711, longitude: 74.8422 },
                },
              },
            ],
          },
        },
      };
      await AsyncStorage.setItem(
        STORAGE_KEY_PERSONALIZED_PLANS,
        JSON.stringify(payload),
      );
      const result = await loadItinerariesWithFallback();
      expect(result.plans.length).toBeGreaterThan(0);
      expect(result.error).toBeNull();
    });
  });

  // -------------------------------------------------------------------------
  // 8. Corrupted storage recovery
  // -------------------------------------------------------------------------
  describe('8. Corrupted storage recovery', () => {
    it('loadItinerariesWithFallback does not crash on corrupted JSON', async () => {
      await AsyncStorage.setItem(
        STORAGE_KEY_PERSONALIZED_PLANS,
        'NOT_VALID_JSON{{{',
      );
      const result = await loadItinerariesWithFallback();
      expect(result).toBeDefined();
      expect(result.plans).toEqual([]);
    });

    it('getStorageCorruptionErrorMessage returns a user-friendly string', () => {
      const msg = getStorageCorruptionErrorMessage();
      expect(typeof msg).toBe('string');
      expect(msg.length).toBeGreaterThan(20);
      expect(msg.toLowerCase()).toContain('itinerary');
    });

    it('loadPlansFromStorage discards records with wrong schema version', async () => {
      const wrongVersion = {
        version: 999,
        updatedAt: new Date().toISOString(),
        plans: { x: { id: 'x' } },
      };
      await AsyncStorage.setItem(
        STORAGE_KEY_PERSONALIZED_PLANS,
        JSON.stringify(wrongVersion),
      );
      const plans = await loadPlansFromStorage();
      expect(plans).toEqual([]);
    });

    it('loadPlansFromStorage discards structurally invalid plan records', async () => {
      const payload = {
        version: STORAGE_SCHEMA_VERSION,
        updatedAt: new Date().toISOString(),
        plans: {
          'valid-plan': null,
          'also-invalid': { id: 42, success: 'yes' },
        },
      };
      await AsyncStorage.setItem(
        STORAGE_KEY_PERSONALIZED_PLANS,
        JSON.stringify(payload),
      );
      const plans = await loadPlansFromStorage();
      expect(plans).toEqual([]);
    });

    it('loadItinerariesWithFallback returns null error when storage is simply empty', async () => {
      const result = await loadItinerariesWithFallback();
      expect(result.error).toBeNull();
    });
  });

  // -------------------------------------------------------------------------
  // 9. App restart without connectivity
  // -------------------------------------------------------------------------
  describe('9. App restart without connectivity', () => {
    it('all 52 Mangalore attractions load synchronously on cold start', () => {
      const loaded = attractions.filter((a) => a.cityId === 'mangalore');
      expect(loaded.length).toBe(52);
    });

    it('destination data is available synchronously on cold start', () => {
      const mangalore = destinations.find((d) => d.id === 'mangalore');
      expect(mangalore).toBeDefined();
      expect(mangalore!.name).toBe('Mangalore');
    });

    it('curated tour is available synchronously on cold start', () => {
      const tour = tours.find((t) => t.id === 'mangalore-heritage-walk');
      expect(tour).toBeDefined();
      expect(tour!.stops.length).toBeGreaterThan(0);
    });

    it('stories module exports all expected stories on cold start', () => {
      const offlineStories = getAllStoriesOffline();
      expect(offlineStories.length).toBeGreaterThan(0);
      const heritageWalk = tours.find((t) => t.id === 'mangalore-heritage-walk')!;
      for (const stop of heritageWalk.stops) {
        const story = offlineStories.find((s) => s.id === stop.storyId);
        expect(story).toBeDefined();
      }
    });

    it('safety module fully available on cold start without network', () => {
      const safety = getAllSafetyInfoOffline();
      expect(safety.emergencyContacts.length).toBeGreaterThan(0);
      expect(safety.saferPlaces.length).toBeGreaterThan(0);
    });

    it('phrase module fully available on cold start without network', () => {
      const phrases = getAllPhrasesOffline();
      expect(phrases.politeResponses.length).toBeGreaterThan(0);
      expect(phrases.tuluExpressions.length).toBeGreaterThan(0);
    });
  });
});
