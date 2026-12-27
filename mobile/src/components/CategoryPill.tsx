// src/components/CategoryPill.tsx
// =============================================================================
// CategoryPill — Standardized Heritage Category Badge (M11)
// =============================================================================
// Displays category labels with distinct, high-contrast coastal editorial styling.
// =============================================================================

import React from 'react';
import { View, Text, StyleSheet, type ViewStyle, type TextStyle } from 'react-native';
import { Colors, Radius, Spacing, Typography, CategoryColors } from '../theme';
import type { Category } from '@shared-types/index';

export const CATEGORY_LABELS: Record<Category, string> = {
  history:      'History',
  religious:    'Religious',
  nature:       'Nature',
  food:         'Food & Flavour',
  architecture: 'Architecture',
  coastal:      'Coastal',
  culture:      'Culture',
};

export interface CategoryPillProps {
  category: Category;
  style?: ViewStyle;
  textStyle?: TextStyle;
  /** When true, uses the specific category accent border rather than neutral */
  colorAccent?: boolean;
}

export function CategoryPill({
  category,
  style,
  textStyle,
  colorAccent = false,
}: CategoryPillProps): React.JSX.Element {
  const accentColor = CategoryColors[category] ?? Colors.accent;

  return (
    <View
      style={[
        styles.pill,
        colorAccent && { borderColor: accentColor },
        style,
      ]}
      accessibilityRole="text"
      accessibilityLabel={`Category: ${CATEGORY_LABELS[category] ?? category}`}
    >
      <View
        style={[
          styles.dot,
          { backgroundColor: accentColor },
        ]}
      />
      <Text
        style={[styles.label, textStyle]}
        maxFontSizeMultiplier={1.3}
        numberOfLines={1}
      >
        {CATEGORY_LABELS[category] ?? category}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.full,
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm + 2,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    ...Typography.label,
    fontSize: 12,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
});
