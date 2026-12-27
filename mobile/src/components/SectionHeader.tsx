// src/components/SectionHeader.tsx
// =============================================================================
// SectionHeader — Editorial Content Group Eyebrow (M11)
// =============================================================================
// Standardized section heading with high contrast, crisp letter-spacing,
// and optional subtitle.
// =============================================================================

import React from 'react';
import { View, Text, StyleSheet, type ViewStyle, type TextStyle } from 'react-native';
import { Colors, Spacing, Typography } from '../theme';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  /** Additional top margin — set false when immediately following another element. */
  spaceAbove?: boolean;
  style?: ViewStyle;
  titleStyle?: TextStyle;
  subtitleStyle?: TextStyle;
}

export function SectionHeader({
  title,
  subtitle,
  spaceAbove = true,
  style,
  titleStyle,
  subtitleStyle,
}: SectionHeaderProps): React.JSX.Element {
  return (
    <View style={[styles.container, spaceAbove && styles.spaceAbove, style]}>
      <Text
        style={[styles.title, titleStyle]}
        maxFontSizeMultiplier={1.3}
        accessibilityRole="header"
      >
        {title}
      </Text>
      {subtitle ? (
        <Text
          style={[styles.subtitle, subtitleStyle]}
          maxFontSizeMultiplier={1.3}
        >
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.sm,
  },
  spaceAbove: {
    marginTop: Spacing.lg,
  },
  title: {
    ...Typography.overline,
    color: Colors.laterite,
    letterSpacing: 1.5,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xxs,
    lineHeight: 18,
  },
});
