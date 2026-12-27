// src/components/LoadingState.tsx
// =============================================================================
// LoadingState — Standardized Editorial Loading View (M11)
// =============================================================================
// Shown while data is being prepared or loaded.
// Aligned with the Coastal Editorial aesthetic.
// =============================================================================

import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet, type ViewStyle } from 'react-native';
import { Colors, Spacing, Typography } from '../theme';

export interface LoadingStateProps {
  message?: string;
  style?: ViewStyle;
}

export function LoadingState({
  message = 'Loading…',
  style,
}: LoadingStateProps): React.JSX.Element {
  return (
    <View
      style={[styles.container, style]}
      accessibilityRole="progressbar"
      accessibilityLiveRegion="polite"
      accessibilityLabel={message}
    >
      <ActivityIndicator size="large" color={Colors.primary} />
      <Text
        style={styles.message}
        maxFontSizeMultiplier={1.3}
      >
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
    gap: Spacing.md,
    backgroundColor: Colors.background,
  },
  message: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
