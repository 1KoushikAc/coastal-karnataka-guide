// mobile/src/__tests__/m13DestinationDetail.test.tsx
// =============================================================================
// M13.1: Destination Detail Experience — Regression & Feature Tests
// =============================================================================
// Covers:
//   1. Opening a valid attraction ID across all 52 catalog entries.
//   2. Handling missing, empty, or invalid attraction IDs gracefully.
//   3. Rendering available destination metadata without fabricating fields.
//   4. Correctly hiding optional sections when underlying fields are absent.
//   5. Clearly distinguishing founder-reviewed vs. independently-verified labels.
//   6. Destinations with Story records (in-tour StopStory link & standalone preview)
//      vs. without Story records, without labeling text narration as audio.
//   7. Navigation to related destinations and circular navigation prevention.
//   8. Regression protection for RootNavigator and existing core routes.
// =============================================================================

import React from 'react';
import { attractions } from '@data/index';
import type { Attraction } from '@shared-types/index';
import {
  resolveAttractionDetail,
  formatVerificationBadge,
  formatGeographicScope,
} from '../engine/discovery/detail';
import {
  AttractionDetailContent,
  navigateToRelatedAttraction,
} from '../screens/AttractionDetailScreen';
import { SectionHeader } from '../components';
import { RootNavigator } from '../navigation/RootNavigator';

// ---------------------------------------------------------------------------
// React Element Tree Helpers
// ---------------------------------------------------------------------------

function collectAllText(node: unknown): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map((child) => collectAllText(child)).join('');
  }
  if (React.isValidElement(node)) {
    const props = node.props as { children?: unknown; title?: unknown };
    const titlePart =
      node.type === SectionHeader && typeof props?.title === 'string'
        ? `${props.title}\n`
        : '';
    return `${titlePart}${collectAllText(props?.children)}\n`;
  }
  return '';
}

function findElements(
  node: unknown,
  predicate: (el: React.ReactElement<any>) => boolean,
): React.ReactElement<any>[] {
  const matches: React.ReactElement<any>[] = [];
  if (!node) return matches;

  if (Array.isArray(node)) {
    for (const child of node) {
      matches.push(...findElements(child, predicate));
    }
    return matches;
  }

  if (React.isValidElement(node)) {
    if (predicate(node)) {
      matches.push(node);
    }
    const props = node.props as { children?: unknown };
    if (props?.children) {
      matches.push(...findElements(props.children, predicate));
    }
  }
  return matches;
}

function createMockNavigation(overrides: Record<string, any> = {}) {
  return {
    navigate: jest.fn(),
    push: jest.fn(),
    goBack: jest.fn(),
    canGoBack: jest.fn(() => true),
    getState: jest.fn(() => ({ routes: [] })),
    setOptions: jest.fn(),
    addListener: jest.fn(() => () => {}),
    ...overrides,
  } as any;
}

// ---------------------------------------------------------------------------
// 1. Valid Attraction ID Resolution & 52-Entry Coverage
// ---------------------------------------------------------------------------

describe('M13.1 — Destination Detail Experience', () => {
  describe('1. Opening valid attraction IDs', () => {
    it('resolves every attraction across the 52-destination catalog cleanly', () => {
      expect(attractions).toHaveLength(52);
      for (const attr of attractions) {
        const detail = resolveAttractionDetail(attr.id);
        expect(detail).not.toBeNull();
        expect(detail!.attraction.id).toBe(attr.id);
        expect(detail!.attraction.name).toBe(attr.name);
      }
    });

    it('renders full AttractionDetailContent for a rich verified landmark', () => {
      const detail = resolveAttractionDetail('kadri-manjunatha-temple');
      const nav = createMockNavigation();

      const tree = AttractionDetailContent({
        detail,
        attractionId: 'kadri-manjunatha-temple',
        navigation: nav,
      });

      const texts = collectAllText(tree);
      expect(texts).toContain('Kadri Manjunatha Temple');
      expect(texts).toContain(detail!.attraction.shortDescription);
      expect(texts).toContain(detail!.historicalSignificance!);
      expect(texts).toContain('HISTORICAL & CULTURAL SIGNIFICANCE');
      expect(texts).toContain('VISITOR HIGHLIGHTS');
      expect(texts).toContain('VISITING INFORMATION');
      expect(texts).toContain('VISITOR TIPS');
      expect(texts).toContain('RELATED & NEARBY DESTINATIONS');
    });
  });

  // ---------------------------------------------------------------------------
  // 2. Handling missing or invalid attraction IDs gracefully
  // ---------------------------------------------------------------------------

  describe('2. Missing or invalid attraction ID handling', () => {
    it('returns null from resolveAttractionDetail for invalid, empty, or undefined IDs', () => {
      expect(resolveAttractionDetail(undefined)).toBeNull();
      expect(resolveAttractionDetail(null)).toBeNull();
      expect(resolveAttractionDetail('')).toBeNull();
      expect(resolveAttractionDetail('   ')).toBeNull();
      expect(resolveAttractionDetail('non-existent-place-xyz')).toBeNull();
    });

    it('renders a helpful EmptyState fallback when detail is null', () => {
      const nav = createMockNavigation();
      const tree = AttractionDetailContent({
        detail: null,
        attractionId: 'unknown-temple-999',
        navigation: nav,
      });

      const emptyStates = findElements(
        tree,
        (el) => el.props?.title === 'Destination Not Found',
      );
      expect(emptyStates).toHaveLength(1);
      expect(emptyStates[0].props.body).toContain('unknown-temple-999');

      // Pressing fallback action calls goBack when possible
      emptyStates[0].props.onAction();
      expect(nav.goBack).toHaveBeenCalledTimes(1);
    });

    it('falls back to ChooseInterest when goBack is unavailable on missing ID screen', () => {
      const nav = createMockNavigation({ canGoBack: jest.fn(() => false) });
      const tree = AttractionDetailContent({
        detail: null,
        attractionId: undefined,
        navigation: nav,
      });

      const emptyStates = findElements(
        tree,
        (el) => el.props?.title === 'Destination Not Found',
      );
      expect(emptyStates).toHaveLength(1);

      emptyStates[0].props.onAction();
      expect(nav.navigate).toHaveBeenCalledWith('ChooseInterest');
    });
  });

  // ---------------------------------------------------------------------------
  // 3. Metadata completeness & hiding unavailable optional sections
  // ---------------------------------------------------------------------------

  describe('3. Optional metadata rendering and hiding unavailable fields', () => {
    const minimalAttraction: Attraction = {
      id: 'minimal-test-place',
      cityId: 'mangalore',
      name: 'Minimal Landmark',
      coordinates: { latitude: 12.87, longitude: 74.84 },
      categories: ['history'],
      shortDescription: 'A verified short overview with no extra optional fields.',
      estimatedVisitDurationMinutes: 25,
      sources: ['https://example.org/source'],
      image: {
        assetKey: 'placeholder-sultan-battery',
        altText: 'Minimal Landmark banner',
        isPlaceholder: true,
      },
    };

    const fullAttraction: Attraction = {
      ...minimalAttraction,
      id: 'full-test-place',
      name: 'Full Metadata Landmark',
      alternateNames: ['Local Name One', 'Historic Title'],
      catalogueCategory: 'Heritage Landmarks, Museums & Cultural Quarters',
      subcategory: 'Coastal Watchtower',
      locality: 'Boloor',
      historicalSignificance: 'Built in 1784 to overlook the river estuary.',
      visitorHighlights: ['Laterite masonry', 'River confluence view'],
      bestVisitingTime: 'Late afternoon before sunset',
      visitorTips: ['Carry drinking water', 'Wear comfortable sandals'],
      safetyInfo: 'Watch footing near elevated stone ledges.',
      admission: { isFree: false, currency: 'INR', amount: 25, notes: 'Ticket at gate' },
      distanceFromCityCenterKm: 0,
      geographicScope: 'mangaluru-city',
      verificationStatus: 'independently-verified',
    };

    it('renders all metadata fields cleanly when present, including 0 km distance', () => {
      const detail = resolveAttractionDetail('full-test-place', [fullAttraction]);
      expect(detail).not.toBeNull();
      expect(detail!.distanceLabel).toBe('Central Mangaluru (0 km)');
      expect(detail!.admissionSummary).toBe('₹25');
      expect(detail!.admissionNotes).toBe('Ticket at gate');
      expect(detail!.alternateNamesText).toBe('Local Name One · Historic Title');
      expect(detail!.geographicScopeLabel).toBe('Mangaluru City Limits');

      const tree = AttractionDetailContent({
        detail,
        attractionId: 'full-test-place',
        navigation: createMockNavigation(),
      });
      const text = collectAllText(tree);

      expect(text).toContain('Full Metadata Landmark');
      expect(text).toContain('Coastal Watchtower');
      expect(text).toContain('📍 Boloor');
      expect(text).toContain('Also known as: Local Name One · Historic Title');
      expect(text).toContain('Built in 1784 to overlook the river estuary.');
      expect(text).toContain('Laterite masonry');
      expect(text).toContain('Late afternoon before sunset');
      expect(text).toContain('Carry drinking water');
      expect(text).toContain('Watch footing near elevated stone ledges.');
      expect(text).toContain('₹25');
      expect(text).toContain('Ticket at gate');
      expect(text).toContain('Central Mangaluru (0 km)');
      expect(text).toContain('Mangaluru City Limits');
    });

    it('hides unavailable optional sections cleanly without fabricated text', () => {
      const detail = resolveAttractionDetail('minimal-test-place', [minimalAttraction]);
      expect(detail).not.toBeNull();
      expect(detail!.historicalSignificance).toBeNull();
      expect(detail!.visitorHighlights).toHaveLength(0);
      expect(detail!.bestVisitingTime).toBeNull();
      expect(detail!.visitorTips).toHaveLength(0);
      expect(detail!.safetyInfo).toBeNull();
      expect(detail!.admissionSummary).toBeNull();
      expect(detail!.distanceLabel).toBeNull();
      expect(detail!.geographicScopeLabel).toBeNull();
      expect(detail!.alternateNamesText).toBeNull();

      const tree = AttractionDetailContent({
        detail,
        attractionId: 'minimal-test-place',
        navigation: createMockNavigation(),
      });
      const text = collectAllText(tree);

      expect(text).toContain('Minimal Landmark');
      expect(text).toContain('A verified short overview with no extra optional fields.');
      expect(text).not.toContain('HISTORICAL & CULTURAL SIGNIFICANCE');
      expect(text).not.toContain('VISITOR HIGHLIGHTS');
      expect(text).not.toContain('VISITOR TIPS');
      expect(text).not.toContain('SAFETY & SITE GUIDANCE');
      expect(text).not.toContain('Also known as:');
      expect(text).not.toContain('Best Time to Visit');
      expect(text).not.toContain('Distance from City Centre');
      expect(text).not.toContain('Geographic Scope');
    });

    it('maps all GeographicScope values accurately', () => {
      expect(formatGeographicScope('mangaluru-city')).toBe('Mangaluru City Limits');
      expect(formatGeographicScope('greater-mangaluru')).toBe('Greater Mangaluru Region');
      expect(formatGeographicScope('nearby-day-trip')).toBe('Nearby Day-Trip Destination');
      expect(formatGeographicScope(undefined)).toBeNull();
    });
  });

  // ---------------------------------------------------------------------------
  // 4. Verification Status Distinction
  // ---------------------------------------------------------------------------

  describe('4. Verification status distinction', () => {
    it('clearly distinguishes founder-reviewed, independently-verified, and pending entries', () => {
      const founderReviewed = formatVerificationBadge('founder-reviewed');
      const independentlyVerified = formatVerificationBadge('independently-verified');
      const pending = formatVerificationBadge('pending-verification');

      expect(founderReviewed.label).toBe('Founder Reviewed');
      expect(founderReviewed.tone).toBe('reviewed');
      expect(founderReviewed.description).toContain('personally reviewed');

      expect(independentlyVerified.label).toBe('Independently Verified');
      expect(independentlyVerified.tone).toBe('verified');
      expect(independentlyVerified.description).toContain('independent public sources');

      expect(pending.label).toBe('Pending Verification');
      expect(pending.tone).toBe('pending');

      expect(founderReviewed.label).not.toBe(independentlyVerified.label);
    });

    it('displays accurate verification badges on real attractions', () => {
      // St. Aloysius Chapel is independently-verified
      const aloysiusDetail = resolveAttractionDetail('st-aloysius-chapel')!;
      expect(aloysiusDetail.verification.label).toBe('Independently Verified');

      // Panambur Beach is founder-reviewed
      const panamburDetail = resolveAttractionDetail('panambur-beach')!;
      expect(panamburDetail.verification.label).toBe('Founder Reviewed');
    });
  });

  // ---------------------------------------------------------------------------
  // 5. Story Integration (With Story vs. Without Story, Honest Text Labels)
  // ---------------------------------------------------------------------------

  describe('5. Story integration & honest text-only labeling', () => {
    it('shows story preview and StopStory navigation for destinations inside an active/curated tour', () => {
      const detail = resolveAttractionDetail('kadri-manjunatha-temple')!;
      expect(detail.story).not.toBeNull();
      expect(detail.tourContext).toEqual({
        tourId: 'mangalore-heritage-walk',
        tourName: 'Mangalore Heritage Walk',
        stopIndex: 0,
      });

      const nav = createMockNavigation();
      const tree = AttractionDetailContent({
        detail,
        attractionId: 'kadri-manjunatha-temple',
        navigation: nav,
      });
      const text = collectAllText(tree);

      expect(text).toContain('HERITAGE STORY');
      expect(text).toContain(detail.story!.title);
      expect(text).not.toMatch(/\bAudio Guide\b/i);
      expect(text).not.toMatch(/\bListen to\b/i);

      const storyBtn = findElements(
        tree,
        (el) =>
          typeof el.props?.accessibilityLabel === 'string' &&
          el.props.accessibilityLabel.includes('Open curated story view'),
      );
      expect(storyBtn).toHaveLength(1);
      storyBtn[0].props.onPress();
      expect(nav.navigate).toHaveBeenCalledWith('StopStory', {
        tourId: 'mangalore-heritage-walk',
        stopIndex: 0,
      });
    });

    it('renders inline story preview/expansion cleanly when a story exists outside static tour stops', () => {
      const detail = resolveAttractionDetail('panambur-beach')!;
      expect(detail.story).not.toBeNull();
      expect(detail.tourContext).toBeNull();

      const onToggleStory = jest.fn();
      const collapsedTree = AttractionDetailContent({
        detail,
        attractionId: 'panambur-beach',
        navigation: createMockNavigation(),
        storyExpanded: false,
        onToggleStory,
      });
      const collapsedText = collectAllText(collapsedTree);
      expect(collapsedText).toContain(detail.story!.title);
      expect(collapsedText).not.toMatch(/\bAudio Guide\b/i);

      // Should NOT expose an invalid StopStory route call when tourContext is null
      const stopStoryBtns = findElements(
        collapsedTree,
        (el) =>
          typeof el.props?.accessibilityLabel === 'string' &&
          el.props.accessibilityLabel.includes('Open curated story view'),
      );
      expect(stopStoryBtns).toHaveLength(0);

      // Expanded view shows all paragraphs
      const expandedTree = AttractionDetailContent({
        detail,
        attractionId: 'panambur-beach',
        navigation: createMockNavigation(),
        storyExpanded: true,
        onToggleStory,
      });
      const expandedText = collectAllText(expandedTree);
      expect(expandedText).toContain(detail.storyParagraphs[detail.storyParagraphs.length - 1]);
    });

    it('shows historical significance and visitor info honestly when no Story record exists', () => {
      const detail = resolveAttractionDetail('adyar-falls')!;
      expect(detail.story).toBeNull();
      expect(detail.historicalSignificance).not.toBeNull();

      const tree = AttractionDetailContent({
        detail,
        attractionId: 'adyar-falls',
        navigation: createMockNavigation(),
      });
      const text = collectAllText(tree);

      expect(text).toContain('A full curated story is not yet written');
      expect(text).toContain(detail.historicalSignificance!);
      expect(text).not.toMatch(/\bAudio\b/i);
    });
  });

  // ---------------------------------------------------------------------------
  // 6. Related Destinations & Circular Navigation Prevention
  // ---------------------------------------------------------------------------

  describe('6. Related destinations & circular navigation safety', () => {
    it('renders related destination cards and navigates on tap', () => {
      const detail = resolveAttractionDetail('someshwara-beach')!;
      expect(detail.relatedAttractions.length).toBeGreaterThan(0);

      const nav = createMockNavigation();
      const tree = AttractionDetailContent({
        detail,
        attractionId: 'someshwara-beach',
        navigation: nav,
      });

      const firstRelated = detail.relatedAttractions[0];
      const relatedButtons = findElements(
        tree,
        (el) =>
          el.props?.accessibilityLabel ===
          `Open details for ${firstRelated.attraction.name}`,
      );
      expect(relatedButtons).toHaveLength(1);

      relatedButtons[0].props.onPress();
      expect(nav.push).toHaveBeenCalledWith('AttractionDetail', {
        attractionId: firstRelated.attraction.id,
      });
    });

    it('prevents self-navigation', () => {
      const nav = createMockNavigation();
      navigateToRelatedAttraction(nav, 'someshwara-beach', 'someshwara-beach');
      expect(nav.push).not.toHaveBeenCalled();
      expect(nav.navigate).not.toHaveBeenCalled();
      expect(nav.goBack).not.toHaveBeenCalled();
    });

    it('uses goBack instead of pushing a duplicate loop when tapping the immediately previous attraction', () => {
      const nav = createMockNavigation({
        getState: jest.fn(() => ({
          routes: [
            { key: 'r1', name: 'ChooseInterest' },
            { key: 'r2', name: 'AttractionDetail', params: { attractionId: 'someshwara-beach' } },
            { key: 'r3', name: 'AttractionDetail', params: { attractionId: 'someshwara-temple' } },
          ],
        })),
      });

      navigateToRelatedAttraction(nav, 'someshwara-temple', 'someshwara-beach');
      expect(nav.goBack).toHaveBeenCalledTimes(1);
      expect(nav.push).not.toHaveBeenCalled();
    });

    it('navigates back to an earlier visited attraction instead of growing the stack infinitely', () => {
      const nav = createMockNavigation({
        getState: jest.fn(() => ({
          routes: [
            { key: 'r1', name: 'AttractionDetail', params: { attractionId: 'someshwara-beach' } },
            { key: 'r2', name: 'AttractionDetail', params: { attractionId: 'ullal-beach' } },
            { key: 'r3', name: 'AttractionDetail', params: { attractionId: 'someshwara-temple' } },
          ],
        })),
      });

      navigateToRelatedAttraction(nav, 'someshwara-temple', 'someshwara-beach');
      expect(nav.navigate).toHaveBeenCalledWith('AttractionDetail', {
        attractionId: 'someshwara-beach',
      });
      expect(nav.push).not.toHaveBeenCalled();
    });
  });

  // ---------------------------------------------------------------------------
  // 7. Navigation Architecture & Regression Protection
  // ---------------------------------------------------------------------------

  describe('7. RootNavigator registration & regression protection', () => {
    const originalDev = (globalThis as any).__DEV__;

    afterEach(() => {
      (globalThis as any).__DEV__ = originalDev;
    });

    it('registers AttractionDetail and preserves all existing core routes in both dev and production', () => {
      const expectedRoutes = [
        'Welcome',
        'TripBuilder',
        'PersonalizedTourPreview',
        'ChooseInterest',
        'AttractionDetail',
        'ChooseTour',
        'TourPreview',
        'ActiveTour',
        'StopStory',
        'QuickHelp',
      ];

      for (const devMode of [true, false]) {
        (globalThis as any).__DEV__ = devMode;
        const navElement = RootNavigator();
        const children = React.Children.toArray(navElement.props.children);
        const screenNames = children
          .filter(
            (c): c is React.ReactElement<{ name: string }> =>
              React.isValidElement(c) && typeof (c.props as any)?.name === 'string',
          )
          .map((c) => c.props.name);

        for (const expected of expectedRoutes) {
          expect(screenNames).toContain(expected);
        }
        expect(navElement.props.initialRouteName).toBe('Welcome');
      }
    });
  });
});
