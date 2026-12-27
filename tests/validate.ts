// =============================================================================
// M1 Validation Script
// Checks referential integrity of the seed data without any test framework.
// Run with: npx ts-node tests/validate.ts
// =============================================================================

import { cities, attractions, stories, tours } from '../src/data';
import type { Tour } from '../src/types';

type ValidationResult = { passed: boolean; errors: string[] };

function validate(): ValidationResult {
  const errors: string[] = [];

  const cityIds = new Set(cities.map((c) => c.id));
  const attractionIds = new Set(attractions.map((a) => a.id));
  const storyIds = new Set(stories.map((s) => s.id));

  // --- 1. All attractions belong to a known city ---
  for (const attr of attractions) {
    if (!cityIds.has(attr.cityId)) {
      errors.push(
        `Attraction "${attr.id}" references unknown cityId "${attr.cityId}"`
      );
    }
  }

  // --- 2. All stories reference a known attraction ---
  for (const story of stories) {
    if (!attractionIds.has(story.attractionId)) {
      errors.push(
        `Story "${story.id}" references unknown attractionId "${story.attractionId}"`
      );
    }
  }

  // --- 3. Tour-level checks ---
  for (const tour of tours) {
    // Tour references a known city
    if (!cityIds.has(tour.cityId)) {
      errors.push(
        `Tour "${tour.id}" references unknown cityId "${tour.cityId}"`
      );
    }

    if (tour.stops.length === 0) {
      errors.push(`Tour "${tour.id}" has no stops`);
    }

    // Check stop ordering is sequential starting at 1
    const orders = tour.stops.map((s) => s.order).sort((a, b) => a - b);
    for (let i = 0; i < orders.length; i++) {
      if (orders[i] !== i + 1) {
        errors.push(
          `Tour "${tour.id}" stop ordering is not sequential. Expected ${
            i + 1
          }, got ${orders[i]}`
        );
      }
    }

    // Each stop must reference a known attraction and a known story
    for (const stop of tour.stops) {
      if (!attractionIds.has(stop.attractionId)) {
        errors.push(
          `Tour "${tour.id}" stop "${stop.id}" references unknown attractionId "${stop.attractionId}"`
        );
      }
      if (!storyIds.has(stop.storyId)) {
        errors.push(
          `Tour "${tour.id}" stop "${stop.id}" references unknown storyId "${stop.storyId}"`
        );
      }
      // Trigger radius must be positive
      if (stop.triggerRadiusMeters <= 0) {
        errors.push(
          `Tour "${tour.id}" stop "${stop.id}" has invalid triggerRadiusMeters: ${stop.triggerRadiusMeters}`
        );
      }
    }

    // Each stop's attraction must belong to the same city as the tour
    for (const stop of tour.stops) {
      const attr = attractions.find((a) => a.id === stop.attractionId);
      if (attr && attr.cityId !== tour.cityId) {
        errors.push(
          `Tour "${tour.id}" stop "${stop.id}" attraction "${attr.id}" ` +
            `belongs to city "${attr.cityId}", not tour city "${tour.cityId}"`
        );
      }
    }

    // Tour hero image check
    if (tour.heroImage && (!tour.heroImage.assetKey || typeof tour.heroImage.assetKey !== 'string')) {
      errors.push(`Tour "${tour.id}" has invalid heroImage assetKey`);
    }
  }

  // --- 4. All attractions must have a valid image reference ---
  for (const attr of attractions) {
    if (!attr.image || typeof attr.image.assetKey !== 'string' || attr.image.assetKey.trim() === '') {
      errors.push(`Attraction "${attr.id}" is missing a valid image reference`);
    }
  }

  // --- 5. Attraction Data Quality & Integrity (Phase 7) ---
  const seenIds = new Set<string>();
  for (const attr of attractions) {
    if (seenIds.has(attr.id)) {
      errors.push(`Duplicate attraction ID detected: "${attr.id}"`);
    }
    seenIds.add(attr.id);

    // Coordinate validation
    if (
      typeof attr.coordinates?.latitude !== 'number' ||
      typeof attr.coordinates?.longitude !== 'number' ||
      isNaN(attr.coordinates.latitude) ||
      isNaN(attr.coordinates.longitude) ||
      attr.coordinates.latitude < 12 ||
      attr.coordinates.latitude > 14 ||
      attr.coordinates.longitude < 74 ||
      attr.coordinates.longitude > 76
    ) {
      errors.push(`Attraction "${attr.id}" has invalid coordinates: ${JSON.stringify(attr.coordinates)}`);
    }

    // Required fields validation
    if (!attr.name || attr.name.trim().length === 0) {
      errors.push(`Attraction "${attr.id}" is missing a valid name`);
    }
    if (!attr.shortDescription || attr.shortDescription.trim().length === 0) {
      errors.push(`Attraction "${attr.id}" is missing a shortDescription`);
    }
    if (!attr.categories || attr.categories.length === 0) {
      errors.push(`Attraction "${attr.id}" has no assigned categories`);
    }
    if (!attr.catalogueCategory) {
      errors.push(`Attraction "${attr.id}" is missing a catalogueCategory`);
    }
    if (!attr.sources || attr.sources.length === 0) {
      errors.push(`Attraction "${attr.id}" is missing sources`);
    }
  }

  // --- 6. Verify All 6 Guide Categories Are Populated ---
  const expectedCategories = [
    'Beaches & Coastal Stretches',
    'Historic Temples',
    'Churches, Cathedrals & Mosques',
    'Heritage Landmarks, Museums & Cultural Quarters',
    'Parks, Nature Reserves, Dams & Viewpoints',
    'Nearby Day-Trip Destinations',
  ];
  const presentCategories = new Set(attractions.map((a) => a.catalogueCategory));
  for (const cat of expectedCategories) {
    if (!presentCategories.has(cat as any)) {
      errors.push(`Catalogue category "${cat}" is missing from attractions database`);
    }
  }

  return { passed: errors.length === 0, errors };
}

// --- Run and report ---
const result = validate();

console.log('\n=== Coastal Karnataka Guide — Data Validation ===\n');
console.log(`Cities     : ${cities.map((c) => c.name).join(', ')}`);
console.log(`Attractions: ${attractions.length} (with image: ${attractions.filter((a) => !!a.image).length})`);
console.log(`Stories    : ${stories.length}`);
console.log(`Tours      : ${tours.length} (with heroImage: ${tours.filter((t) => !!t.heroImage).length})`);
console.log(`Stops      : ${tours.reduce((n, t) => n + t.stops.length, 0)}`);

// Print Category Distribution
console.log('\n--- Category Distribution ---');
const categoryCounts: Record<string, number> = {};
for (const a of attractions) {
  const cat = a.catalogueCategory ?? 'Unassigned';
  categoryCounts[cat] = (categoryCounts[cat] ?? 0) + 1;
}
for (const [cat, count] of Object.entries(categoryCounts)) {
  console.log(`  • ${cat.padEnd(50)}: ${count}`);
}
console.log('');

if (result.passed) {
  console.log('✅  All validation checks passed.\n');
  process.exit(0);
} else {
  console.error('❌  Validation failed:\n');
  result.errors.forEach((e) => console.error('   •', e));
  console.log('');
  process.exit(1);
}
