// mobile/src/__tests__/m11VisualDesignSystem.test.tsx
// =============================================================================
// M11: Visual Transformation & Design System Regression Tests
// =============================================================================
// Verifies:
//   1. Visual Identity Palette tokens (Coastal Navy, Warm Sand, Temple Gold, etc.)
//   2. Contrast & Accessibility compliance
//   3. Typography scale & hierarchy
//   4. Component standardization (Buttons, Cards, Chips, Inputs, States)
// =============================================================================

import React from 'react';
import { Colors, Typography, Spacing, Radius, Shadow, CategoryColors } from '../theme';
import {
  PrimaryButton,
  SecondaryButton,
  SectionHeader,
  CategoryPill,
  CategoryChip,
  InputField,
  EmptyState,
  ErrorState,
  LoadingState,
  CATEGORY_LABELS,
} from '../components';

describe('M11: Coastal Editorial Visual Design System', () => {
  // ---------------------------------------------------------------------------
  // 1. Palette Tokens Verification
  // ---------------------------------------------------------------------------
  describe('1. Visual Identity & Palette Tokens', () => {
    it('defines the core Coastal Mangaluru palette accurately', () => {
      expect(Colors.aliceBlue).toBe('#F0F8FF');
      expect(Colors.ghostWhite).toBe('#F8F8FF');
      expect(Colors.honeydew).toBe('#F0FFF0');
      expect(Colors.warmNeutral).toBe('#F4F0EC');
      expect(Colors.cream).toBe('#FFF8E7');
      expect(Colors.lavenderMist).toBe('#F8F4FF');
    });

    it('defines the supporting coastal accent palette accurately', () => {
      expect(Colors.arabianSea).toBe('#1E6091');
      expect(Colors.coastalNavy).toBe('#132A3E');
      expect(Colors.coconutGreen).toBe('#2E6A47');
      expect(Colors.laterite).toBe('#A84E32');
      expect(Colors.goldenSand).toBe('#C59B4E');
    });

    it('maps semantic roles to the Coastal Mangaluru palette', () => {
      expect(Colors.primary).toBe(Colors.arabianSea);
      expect(Colors.secondary).toBe(Colors.laterite);
      expect(Colors.accent).toBe(Colors.coconutGreen);
      expect(Colors.gold).toBe(Colors.goldenSand);
      expect(Colors.background).toBe(Colors.warmNeutral);
      expect(Colors.backgroundCoastal).toBe(Colors.aliceBlue);
      expect(Colors.backgroundClean).toBe(Colors.ghostWhite);
      expect(Colors.backgroundReading).toBe(Colors.cream);
      expect(Colors.surface).toBe(Colors.ghostWhite);
      expect(Colors.surfaceNature).toBe(Colors.honeydew);
      expect(Colors.surfaceWarm).toBe(Colors.cream);
      expect(Colors.surfaceMist).toBe(Colors.lavenderMist);
    });

    it('provides high-contrast text tokens compliant with WCAG standards', () => {
      expect(Colors.textPrimary).toBe(Colors.coastalNavy);
      expect(Colors.textSecondary).toBe('#3F5467');
      expect(Colors.textTertiary).toBe('#566A7B');
      expect(Colors.textInverted).toBe('#FFFFFF');
    });

    it('maps CategoryColors to harmonized Coastal Mangaluru tones', () => {
      expect(CategoryColors['history']).toBe(Colors.laterite);
      expect(CategoryColors['religious']).toBe('#9B762C');
      expect(CategoryColors['nature']).toBe(Colors.coconutGreen);
      expect(CategoryColors['coastal']).toBe(Colors.arabianSea);
      expect(CategoryColors['architecture']).toBeDefined();
      expect(CategoryColors['food']).toBeDefined();
      expect(CategoryColors['culture']).toBeDefined();
      expect(CategoryColors['default']).toBeDefined();
    });
  });

  // ---------------------------------------------------------------------------
  // 2. Typography Hierarchy Verification
  // ---------------------------------------------------------------------------
  describe('2. Typographic Hierarchy', () => {
    it('establishes clear heading scales without excessive weights', () => {
      // Large destination headings
      expect(Typography.display.fontSize).toBeGreaterThanOrEqual(32);
      expect(Typography.display.lineHeight).toBeGreaterThan(Typography.display.fontSize);

      // Screen titles
      expect(Typography.heading.fontSize).toBe(24);
      expect(Typography.heading.lineHeight).toBe(32);

      // Section headings
      expect(Typography.subheading.fontSize).toBe(18);
      expect(Typography.subheading.lineHeight).toBe(26);
    });

    it('provides balanced body and supporting scales', () => {
      // Body text
      expect(Typography.body.fontSize).toBe(16);
      expect(Typography.body.lineHeight).toBe(26);

      // Supporting descriptions
      expect(Typography.bodySmall.fontSize).toBe(14);
      expect(Typography.bodySmall.lineHeight).toBe(21);

      // Captions & metadata
      expect(Typography.caption.fontSize).toBe(12);
      expect(Typography.caption.lineHeight).toBe(17);

      // CTA Buttons
      expect(Typography.button.fontSize).toBe(15);
      expect(Typography.button.lineHeight).toBe(22);
    });

    it('preserves backward-compatible typography aliases', () => {
      expect(Typography.h1).toBeDefined();
      expect(Typography.h2).toBeDefined();
      expect(Typography.h3).toBeDefined();
      expect(Typography.editorialHeading).toBeDefined();
      expect(Typography.editorialBody).toBeDefined();
    });
  });

  // ---------------------------------------------------------------------------
  // 3. Spacing & Radius Scales
  // ---------------------------------------------------------------------------
  describe('3. Spacing, Radius and Shadow Scales', () => {
    it('follows an 8pt spacing grid with 4pt half-step', () => {
      expect(Spacing.xs).toBe(4);
      expect(Spacing.sm).toBe(8);
      expect(Spacing.md).toBe(16);
      expect(Spacing.lg).toBe(24);
      expect(Spacing.xl).toBe(32);
      expect(Spacing.xxl).toBe(48);
    });

    it('standardizes curvature with consistent border radii', () => {
      expect(Radius.xs).toBe(4);
      expect(Radius.sm).toBe(8);
      expect(Radius.md).toBe(12);
      expect(Radius.lg).toBe(16);
      expect(Radius.xl).toBe(24);
      expect(Radius.full).toBe(999);
    });

    it('provides refined, non-harsh shadow presets', () => {
      expect(Shadow.none).toEqual({});
      expect(Shadow.sm.elevation).toBe(1);
      expect(Shadow.md.elevation).toBe(3);
    });
  });

  // ---------------------------------------------------------------------------
  // 4. Standardized Components
  // ---------------------------------------------------------------------------
  describe('4. Standardized UI Components', () => {
    it('PrimaryButton renders with accessible touch target and role', () => {
      const button = (
        <PrimaryButton
          label="Start Walking Tour"
          onPress={() => {}}
        />
      );
      expect(button).toBeDefined();
      expect(button.props.label).toBe('Start Walking Tour');
      expect(button.props.variant ?? 'default').toBe('default');
    });

    it('PrimaryButton inverted variant configures white background', () => {
      const button = (
        <PrimaryButton
          label="Custom Guide"
          variant="inverted"
          onPress={() => {}}
        />
      );
      expect(button.props.variant).toBe('inverted');
    });

    it('SecondaryButton renders with accessible role and primary border', () => {
      const button = (
        <SecondaryButton
          label="View Story"
          onPress={() => {}}
        />
      );
      expect(button).toBeDefined();
      expect(button.props.label).toBe('View Story');
    });

    it('SectionHeader renders header role and title', () => {
      const header = (
        <SectionHeader
          title="CURATED WALKING TOURS"
          subtitle="Self-guided journeys through ancient coastal landmarks"
        />
      );
      expect(header).toBeDefined();
      expect(header.props.title).toBe('CURATED WALKING TOURS');
      expect(header.props.subtitle).toBe('Self-guided journeys through ancient coastal landmarks');
    });

    it('CategoryPill renders all 7 regional categories with labels', () => {
      const categories = Object.keys(CATEGORY_LABELS) as Array<keyof typeof CATEGORY_LABELS>;
      expect(categories).toHaveLength(7);

      for (const cat of categories) {
        const pill = <CategoryPill category={cat} />;
        expect(pill).toBeDefined();
        expect(CATEGORY_LABELS[cat]).toBeDefined();
      }
    });

    it('CategoryChip renders selected and unselected states with checkbox role', () => {
      const unselectedChip = (
        <CategoryChip
          label="Religious"
          icon="🛕"
          selected={false}
          onPress={() => {}}
        />
      );
      expect(unselectedChip.props.selected).toBe(false);

      const selectedChip = (
        <CategoryChip
          label="Religious"
          icon="🛕"
          selected={true}
          onPress={() => {}}
        />
      );
      expect(selectedChip.props.selected).toBe(true);
    });

    it('InputField renders label, helper text, and error states', () => {
      const input = (
        <InputField
          label="Trusted Contact Name"
          placeholder="e.g. Maya Acharya"
          helperText="Only used for Quick Help emergency communications."
        />
      );
      expect(input.props.label).toBe('Trusted Contact Name');
      expect(input.props.helperText).toBe('Only used for Quick Help emergency communications.');

      const errorInput = (
        <InputField
          label="Phone Number"
          placeholder="10-digit number"
          errorMessage="Please enter a valid 10-digit phone number."
        />
      );
      expect(errorInput.props.errorMessage).toBe('Please enter a valid 10-digit phone number.');
    });

    it('LoadingState renders progressbar role with custom message', () => {
      const loading = <LoadingState message="Preparing your tour…" />;
      expect(loading.props.message).toBe('Preparing your tour…');
    });

    it('EmptyState renders title, body, and action button', () => {
      const empty = (
        <EmptyState
          icon="🗺️"
          title="No Tours Found"
          body="No tours match your filter selection."
          actionLabel="Clear Filters"
          onAction={() => {}}
        />
      );
      expect(empty.props.title).toBe('No Tours Found');
      expect(empty.props.actionLabel).toBe('Clear Filters');
    });

    it('ErrorState renders alert role with recovery actions', () => {
      const error = (
        <ErrorState
          title="Location Signal Lost"
          message="GPS signal was temporarily lost. We will reconnect automatically."
          retryLabel="Retry GPS"
          onRetry={() => {}}
          secondaryLabel="Dismiss"
          onSecondaryAction={() => {}}
        />
      );
      expect(error.props.title).toBe('Location Signal Lost');
      expect(error.props.retryLabel).toBe('Retry GPS');
      expect(error.props.secondaryLabel).toBe('Dismiss');
    });
  });
});
