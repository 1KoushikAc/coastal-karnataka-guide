// mobile/src/components/OfflineBanner.tsx
// =============================================================================
// M10/M11: Subtle Offline Indicator Banner
// =============================================================================
// A lightweight, non-intrusive banner that appears only when the device has
// no internet connectivity AND a check has completed.
// Standardized with Coastal Editorial design tokens.
// Never blocks locally-available content.
// =============================================================================

import React from 'react';
import { View, Text, StyleSheet, type ViewStyle } from 'react-native';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { useConnectivity } from '../hooks/useConnectivity';

export interface OfflineBannerProps {
  /** Optional explicit online state. If omitted, derives from useConnectivity(). */
  isOnline?: boolean;
  /** Optional explicit check completion flag. If omitted, derives from useConnectivity(). */
  hasChecked?: boolean;
  /** Container style overrides. */
  style?: ViewStyle;
}

export function OfflineBanner({
  isOnline: propIsOnline,
  hasChecked: propHasChecked,
  style,
}: OfflineBannerProps): React.JSX.Element | null {
  const connectivity = useConnectivity();
  const isOnline = propIsOnline !== undefined ? propIsOnline : connectivity.isOnline;
  const hasChecked = propHasChecked !== undefined ? propHasChecked : connectivity.hasChecked;

  if (!hasChecked || isOnline) {
    return null;
  }

  return (
    <View testID="offline-banner" style={[styles.container, style]}>
      <Text
        style={styles.text}
        maxFontSizeMultiplier={1.2}
      >
        📡 Offline — local content available
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surfaceCoastal,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    alignSelf: 'center',
    marginVertical: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.arabianSeaBorder,
    ...Shadow.sm,
  },
  text: {
    ...Typography.caption,
    color: Colors.primary,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
  },
});
