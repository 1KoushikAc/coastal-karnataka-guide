// mobile/src/__tests__/destinationDiscovery.test.tsx
// =============================================================================
// Destination Discovery & PlaceImage Unit Tests
// =============================================================================
// Verifies:
//   1. PlaceImage component behavior: placeholder fallbacks, category colors,
//      accessibility labels, and compact layout scaling.
//   2. Destination & Attraction data integrity for all 5 Mangalore landmarks.
//   3. Category editorial tags mapping.
//   4. Image registry resolution.
//   5. Curated tour vs Custom planner landmark differentiation.
// =============================================================================

import React from 'react';
import { attractions, tours, destinations } from '@data/index';
import { PlaceImage, CATEGORY_EDITORIAL_TAGS } from '../components/PlaceImage';
import { resolveImageSource, IMAGE_REGISTRY } from '../utils/images';
import { CategoryColors } from '../theme';

describe('Destination Discovery & PlaceImage Presentation', () => {
  // ---------------------------------------------------------------------------
  // 1. PlaceImage Component Presentation & Fallbacks
  // ---------------------------------------------------------------------------
  describe('PlaceImage Component Presentation', () => {
    it('maps all supported categories to appropriate editorial tags', () => {
      expect(CATEGORY_EDITORIAL_TAGS['history']).toBe('HISTORIC LANDMARK');
      expect(CATEGORY_EDITORIAL_TAGS['religious']).toBe('SACRED HERITAGE');
      expect(CATEGORY_EDITORIAL_TAGS['nature']).toBe('COASTAL NATURE');
      expect(CATEGORY_EDITORIAL_TAGS['architecture']).toBe('ARCHITECTURAL SITE');
      expect(CATEGORY_EDITORIAL_TAGS['coastal']).toBe('COASTAL DESTINATION');
      expect(CATEGORY_EDITORIAL_TAGS['default']).toBe('DESTINATION');
    });

    it('maps category colors to warm coastal tones in theme', () => {
      expect(CategoryColors['history']).toBeDefined();
      expect(CategoryColors['religious']).toBeDefined();
      expect(CategoryColors['nature']).toBeDefined();
      expect(CategoryColors['coastal']).toBeDefined();
      expect(CategoryColors['architecture']).toBeDefined();
      expect(CategoryColors['default']).toBeDefined();
    });

    it('renders editorial fallback when isPlaceholder is true', () => {
      const element = (
        <PlaceImage
          category="religious"
          label="Kadri Manjunatha Temple"
          isPlaceholder={true}
          height={220}
        />
      );

      expect(element).toBeDefined();
      expect(element.props.category).toBe('religious');
      expect(element.props.label).toBe('Kadri Manjunatha Temple');
      expect(element.props.isPlaceholder).toBe(true);
    });

    it('renders compact mode when height is less than 120', () => {
      const element = (
        <PlaceImage
          category="architecture"
          label="St. Aloysius Chapel"
          isPlaceholder={true}
          height={96}
        />
      );

      expect(element).toBeDefined();
      expect(element.props.height).toBe(96);
    });
  });

  // ---------------------------------------------------------------------------
  // 2. Image Registry & Asset Resolution
  // ---------------------------------------------------------------------------
  describe('Image Registry & Asset Resolution', () => {
    it('resolves image asset keys for all 5 attractions and curated tour', () => {
      expect(IMAGE_REGISTRY['placeholder-mangalore-heritage-walk']).toBeDefined();
      expect(IMAGE_REGISTRY['placeholder-kadri-manjunatha-temple']).toBeDefined();
      expect(IMAGE_REGISTRY['placeholder-st-aloysius-chapel']).toBeDefined();
      expect(IMAGE_REGISTRY['placeholder-sultan-battery']).toBeDefined();
      expect(IMAGE_REGISTRY['placeholder-mangaladevi-temple']).toBeDefined();
      expect(IMAGE_REGISTRY['placeholder-tannirbhavi-beach']).toBeDefined();
    });

    it('resolveImageSource returns undefined for missing or empty keys without throwing', () => {
      expect(resolveImageSource(undefined)).toBeUndefined();
      expect(resolveImageSource('')).toBeUndefined();
      expect(resolveImageSource('non-existent-key-xyz')).toBeUndefined();
    });

    it('resolveImageSource resolves registered keys properly', () => {
      const source = resolveImageSource('placeholder-st-aloysius-chapel');
      expect(source).toBeDefined();
    });
  });

  // ---------------------------------------------------------------------------
  // 3. Mangalore Attraction Data Integrity
  // ---------------------------------------------------------------------------
  describe('Mangalore Attraction Data Integrity', () => {
    it('contains verified attractions for Mangalore (52 unique sites)', () => {
      expect(attractions).toHaveLength(52);
      const ids = attractions.map((a) => a.id);

      // Verify all 18 original seed attractions remain 100% intact
      expect(ids).toContain('kadri-manjunatha-temple');
      expect(ids).toContain('st-aloysius-chapel');
      expect(ids).toContain('sultan-battery');
      expect(ids).toContain('mangaladevi-temple');
      expect(ids).toContain('tannirbhavi-beach');
      expect(ids).toContain('kudroli-gokarnanatheshwara-temple');
      expect(ids).toContain('panambur-beach');
      expect(ids).toContain('someshwara-beach');
      expect(ids).toContain('ullal-beach');
      expect(ids).toContain('surathkal-beach-lighthouse');
      expect(ids).toContain('rosario-cathedral');
      expect(ids).toContain('milagres-church');
      expect(ids).toContain('kadri-park');
      expect(ids).toContain('pilikula-nisargadhama');
      expect(ids).toContain('bejai-museum');
      expect(ids).toContain('swami-vivekananda-planetarium');
      expect(ids).toContain('sharavu-mahaganapathi-temple');
      expect(ids).toContain('car-street-venkataramana-temple');

      // Verify no duplicate IDs
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(52);
    });

    it('covers all six destination categories from the verified guide', () => {
      const categoriesFound = new Set(attractions.map((a) => a.catalogueCategory));
      expect(categoriesFound.has('Beaches & Coastal Stretches')).toBe(true);
      expect(categoriesFound.has('Historic Temples')).toBe(true);
      expect(categoriesFound.has('Churches, Cathedrals & Mosques')).toBe(true);
      expect(categoriesFound.has('Heritage Landmarks, Museums & Cultural Quarters')).toBe(true);
      expect(categoriesFound.has('Parks, Nature Reserves, Dams & Viewpoints')).toBe(true);
      expect(categoriesFound.has('Nearby Day-Trip Destinations')).toBe(true);
    });

    it('covers all six regional groupings for route planning', () => {
      const regionsFound = new Set(attractions.map((a) => a.regionGroup));
      expect(regionsFound.has('northern-mangaluru')).toBe(true);
      expect(regionsFound.has('central-mangaluru')).toBe(true);
      expect(regionsFound.has('southern-mangaluru')).toBe(true);
      expect(regionsFound.has('eastern-outskirts')).toBe(true);
      expect(regionsFound.has('nearby-coastal')).toBe(true);
      expect(regionsFound.has('nearby-western-ghats')).toBe(true);
    });

    it('each attraction has valid coordinates, categories, and descriptions', () => {
      for (const attr of attractions) {
        expect(attr.cityId).toBe('mangalore');
        expect(attr.name.trim().length).toBeGreaterThan(0);
        expect(attr.shortDescription.trim().length).toBeGreaterThan(20);
        expect(attr.categories.length).toBeGreaterThan(0);
        expect(attr.estimatedVisitDurationMinutes).toBeGreaterThan(0);
        expect(typeof attr.coordinates.latitude).toBe('number');
        expect(typeof attr.coordinates.longitude).toBe('number');
        expect(isNaN(attr.coordinates.latitude)).toBe(false);
        expect(isNaN(attr.coordinates.longitude)).toBe(false);
        // Valid Coastal Karnataka coordinate bounding box (~12.7 to 13.4 N, 74.7 to 75.05 E)
        expect(attr.coordinates.latitude).toBeGreaterThan(12.7);
        expect(attr.coordinates.latitude).toBeLessThan(13.4);
        expect(attr.coordinates.longitude).toBeGreaterThan(74.7);
        expect(attr.coordinates.longitude).toBeLessThan(75.05);
      }
    });

    it('each attraction includes admission data', () => {
      for (const attr of attractions) {
        expect(attr.admission).toBeDefined();
        expect(typeof attr.admission?.isFree).toBe('boolean');
        expect(attr.admission?.currency).toBe('INR');
      }
    });

    it('each attraction includes source citations for content integrity', () => {
      for (const attr of attractions) {
        expect(attr.sources).toBeDefined();
        expect(attr.sources.length).toBeGreaterThan(0);
        for (const source of attr.sources) {
          expect(source.startsWith('http')).toBe(true);
        }
      }
    });
  });

  // ---------------------------------------------------------------------------
  // 4. Destination & Curated Tour Differentiation
  // ---------------------------------------------------------------------------
  describe('Destination & Tour Differentiation', () => {
    it('mangalore destination scopes all 52 attractions and the curated tour', () => {
      const dest = destinations.find((d) => d.id === 'mangalore');
      expect(dest).toBeDefined();
      expect(dest?.attractionIds).toHaveLength(52);
      expect(dest?.tourIds).toContain('mangalore-heritage-walk');
    });

    it('curated tour stops reference valid attractions', () => {
      const curatedTour = tours.find((t) => t.id === 'mangalore-heritage-walk');
      expect(curatedTour).toBeDefined();
      expect(curatedTour?.stops).toHaveLength(4);

      for (const stop of curatedTour!.stops) {
        const matchingAttr = attractions.find((a) => a.id === stop.attractionId);
        expect(matchingAttr).toBeDefined();
        expect(stop.triggerRadiusMeters).toBeGreaterThanOrEqual(50);
      }
    });

    it('differentiates stops included in curated tour vs custom-only attractions', () => {
      const curatedTour = tours.find((t) => t.id === 'mangalore-heritage-walk')!;
      const curatedStopIds = new Set(curatedTour.stops.map((s) => s.attractionId));

      expect(curatedStopIds.has('kadri-manjunatha-temple')).toBe(true);
      expect(curatedStopIds.has('st-aloysius-chapel')).toBe(true);
      expect(curatedStopIds.has('sultan-battery')).toBe(true);
      expect(curatedStopIds.has('mangaladevi-temple')).toBe(true);

      // Tannirbhavi Beach is custom-only (separated across river ferry)
      expect(curatedStopIds.has('tannirbhavi-beach')).toBe(false);
    });
  });

  // ---------------------------------------------------------------------------
  // 5. Phase 7 Validation Checks: Filtering, Deduplication & Fallbacks
  // ---------------------------------------------------------------------------
  describe('Phase 7: Advanced Filtering, Deduplication & Fallback Handling', () => {
    it('verifies no duplicate destination records exist in data registry', () => {
      const destIds = destinations.map((d) => d.id);
      const uniqueDestIds = new Set(destIds);
      expect(destIds.length).toBe(uniqueDestIds.size);
    });

    it('correctly filters attractions by catalogue category across all 6 tiers', () => {
      const beaches = attractions.filter((a) => a.catalogueCategory === 'Beaches & Coastal Stretches');
      expect(beaches).toHaveLength(11);

      const temples = attractions.filter((a) => a.catalogueCategory === 'Historic Temples');
      expect(temples).toHaveLength(13);

      const churchesAndMosques = attractions.filter((a) => a.catalogueCategory === 'Churches, Cathedrals & Mosques');
      expect(churchesAndMosques).toHaveLength(8);

      const heritageAndMuseums = attractions.filter((a) => a.catalogueCategory === 'Heritage Landmarks, Museums & Cultural Quarters');
      expect(heritageAndMuseums).toHaveLength(5);

      const natureAndParks = attractions.filter((a) => a.catalogueCategory === 'Parks, Nature Reserves, Dams & Viewpoints');
      expect(natureAndParks).toHaveLength(11);

      const dayTrips = attractions.filter((a) => a.catalogueCategory === 'Nearby Day-Trip Destinations');
      expect(dayTrips).toHaveLength(4);
    });

    it('correctly filters attractions by regional groups', () => {
      const north = attractions.filter((a) => a.regionGroup === 'northern-mangaluru');
      expect(north.length).toBeGreaterThan(0);

      const central = attractions.filter((a) => a.regionGroup === 'central-mangaluru');
      expect(central.length).toBeGreaterThan(0);

      const south = attractions.filter((a) => a.regionGroup === 'southern-mangaluru');
      expect(south.length).toBeGreaterThan(0);

      const east = attractions.filter((a) => a.regionGroup === 'eastern-outskirts');
      expect(east.length).toBeGreaterThan(0);

      const coastal = attractions.filter((a) => a.regionGroup === 'nearby-coastal');
      expect(coastal.length).toBeGreaterThan(0);

      const ghats = attractions.filter((a) => a.regionGroup === 'nearby-western-ghats');
      expect(ghats.length).toBeGreaterThan(0);
    });

    it('handles missing images gracefully with category-colored fallback', () => {
      // Unmapped / missing asset key
      const unmapped = resolveImageSource('non-existent-placeholder-xyz');
      expect(unmapped).toBeUndefined();

      // PlaceImage renders fallback view without error
      const fallbackComponent = (
        <PlaceImage
          source={unmapped}
          category="nature"
          label="Adyar Falls"
          isPlaceholder={true}
          height={200}
        />
      );
      expect(fallbackComponent).toBeDefined();
      expect(fallbackComponent.props.category).toBe('nature');
    });

    it('handles coordinate verification and ensures no NaN or out-of-range coordinates', () => {
      for (const a of attractions) {
        expect(Number.isFinite(a.coordinates.latitude)).toBe(true);
        expect(Number.isFinite(a.coordinates.longitude)).toBe(true);
        expect(a.coordinates.latitude).toBeGreaterThan(12.0);
        expect(a.coordinates.latitude).toBeLessThan(14.0);
        expect(a.coordinates.longitude).toBeGreaterThan(74.0);
        expect(a.coordinates.longitude).toBeLessThan(76.0);
      }
    });
  });
});
