// src/components/InterestItem.tsx
// =============================================================================
// InterestItem — Theme & Category Card for Interest Selection (M11)
// =============================================================================
// Distinctive, touch-friendly card representing a travel interest.
// Standardized with Coastal Editorial design tokens, 82dp+ touch target,
// and accessible contrast.
// =============================================================================

import React from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  type ViewStyle,
} from 'react-native';
import { Colors, Radius, Spacing, Typography, Shadow } from '../theme';

export interface InterestItemProps {
  icon: string;
  label: string;
  tagline: string;
  onPress: () => void;
  tourCount?: number;
  isUpcoming?: boolean;
  style?: ViewStyle;
}

export function InterestItem({
  icon,
  label,
  tagline,
  onPress,
  tourCount,
  isUpcoming = false,
  style,
}: InterestItemProps): React.JSX.Element {
  return (
    <TouchableOpacity
      style={[styles.card, isUpcoming && styles.cardUpcoming, style]}
      onPress={onPress}
      activeOpacity={isUpcoming ? 1 : 0.76}
      disabled={isUpcoming}
      accessibilityRole="button"
      accessibilityLabel={`Explore ${label} tours`}
      accessibilityState={{ disabled: isUpcoming }}
    >
      <View style={styles.iconWrap}>
        <Text style={styles.icon} accessibilityElementsHidden>
          {icon}
        </Text>
      </View>

      <View style={styles.textCol}>
        <View style={styles.titleRow}>
          <Text
            style={styles.label}
            maxFontSizeMultiplier={1.3}
            numberOfLines={1}
          >
            {label}
          </Text>
          {tourCount !== undefined && tourCount > 0 && (
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText} maxFontSizeMultiplier={1.2}>
                {tourCount} {tourCount === 1 ? 'Tour' : 'Tours'}
              </Text>
            </View>
          )}
          {isUpcoming && (
            <View style={styles.upcomingBadge}>
              <Text style={styles.upcomingBadgeText} maxFontSizeMultiplier={1.2}>
                In Guide Prep
              </Text>
            </View>
          )}
        </View>

        <Text
          style={styles.tagline}
          numberOfLines={2}
          maxFontSizeMultiplier={1.3}
        >
          {tagline}
        </Text>
      </View>

      {!isUpcoming && (
        <Text style={styles.arrow} accessibilityElementsHidden>
          →
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 84,
    ...Shadow.sm,
  },
  cardUpcoming: {
    backgroundColor: Colors.surfaceMist,
    borderColor: Colors.lavenderBorder,
    opacity: 0.9,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceWarm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.goldenSandBorder,
  },
  icon: {
    fontSize: 24,
  },
  textCol: {
    flex: 1,
    gap: 3,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: Spacing.xs,
  },
  label: {
    ...Typography.subheading,
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  countBadge: {
    backgroundColor: Colors.accentLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.natureRingBorder,
  },
  countBadgeText: {
    ...Typography.caption,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.accentDark,
  },
  upcomingBadge: {
    backgroundColor: Colors.lavenderSoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.lavenderBorder,
  },
  upcomingBadgeText: {
    ...Typography.caption,
    fontSize: 10,
    fontWeight: '600',
    color: Colors.lavenderAccent,
  },
  tagline: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  arrow: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
    marginLeft: Spacing.sm,
  },
});
