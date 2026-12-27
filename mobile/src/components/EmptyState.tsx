// src/components/EmptyState.tsx
// =============================================================================
// EmptyState — Standardized Editorial Empty View (M11)
// =============================================================================
// Shown when a collection, query, or screen has no items.
// Offers clear explanation and optional action CTA.
// =============================================================================

import React from 'react';
import { View, Text, StyleSheet, type ViewStyle } from 'react-native';
import { Colors, Spacing, Typography } from '../theme';
import { PrimaryButton } from './PrimaryButton';

export interface EmptyStateProps {
  icon?: string;
  title: string;
  body?: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: ViewStyle;
}

export function EmptyState({
  icon = '🗺️',
  title,
  body,
  actionLabel,
  onAction,
  style,
}: EmptyStateProps): React.JSX.Element {
  return (
    <View
      style={[styles.container, style]}
      accessibilityRole="text"
    >
      <Text style={styles.icon} accessibilityElementsHidden>
        {icon}
      </Text>
      <Text
        style={styles.title}
        maxFontSizeMultiplier={1.3}
        accessibilityRole="header"
      >
        {title}
      </Text>
      {body ? (
        <Text
          style={styles.body}
          maxFontSizeMultiplier={1.3}
        >
          {body}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <View style={styles.actionWrap}>
          <PrimaryButton label={actionLabel} onPress={onAction} />
        </View>
      ) : null}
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
  },
  icon: {
    fontSize: 44,
    marginBottom: Spacing.xs,
  },
  title: {
    ...Typography.subheading,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  body: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  actionWrap: {
    marginTop: Spacing.md,
    width: '100%',
    maxWidth: 280,
  },
});
