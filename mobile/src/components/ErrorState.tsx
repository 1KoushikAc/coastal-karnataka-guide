// src/components/ErrorState.tsx
// =============================================================================
// ErrorState — Standardized Editorial Error & Recovery View (M11)
// =============================================================================
// Displays a calm, dignified message when a resource or action fails.
// Avoids technical stack dumps or alarming red screens.
// Provides a clear path to retry or return.
// =============================================================================

import React from 'react';
import { View, Text, StyleSheet, type ViewStyle } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  retryLabel?: string;
  onRetry?: () => void;
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
  style?: ViewStyle;
}

export function ErrorState({
  title = 'Something Went Wrong',
  message = 'We could not complete your request. Your locally saved travel information remains safe.',
  retryLabel = 'Try Again',
  onRetry,
  secondaryLabel,
  onSecondaryAction,
  style,
}: ErrorStateProps): React.JSX.Element {
  return (
    <View
      style={[styles.container, style]}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
    >
      <View style={styles.iconCircle}>
        <Text style={styles.icon} accessibilityElementsHidden>
          ⚠️
        </Text>
      </View>

      <Text
        style={styles.title}
        maxFontSizeMultiplier={1.3}
        accessibilityRole="header"
      >
        {title}
      </Text>

      <Text
        style={styles.message}
        maxFontSizeMultiplier={1.3}
      >
        {message}
      </Text>

      <View style={styles.actionsCol}>
        {onRetry && (
          <PrimaryButton
            label={retryLabel}
            onPress={onRetry}
            style={styles.actionBtn}
          />
        )}
        {secondaryLabel && onSecondaryAction && (
          <SecondaryButton
            label={secondaryLabel}
            onPress={onSecondaryAction}
            style={styles.actionBtn}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
    gap: Spacing.sm,
    backgroundColor: Colors.background,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.errorLight,
    borderWidth: 1,
    borderColor: Colors.errorRingBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  icon: {
    fontSize: 28,
  },
  title: {
    ...Typography.subheading,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  message: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 320,
  },
  actionsCol: {
    marginTop: Spacing.md,
    width: '100%',
    maxWidth: 280,
    gap: Spacing.sm,
  },
  actionBtn: {
    width: '100%',
  },
});
