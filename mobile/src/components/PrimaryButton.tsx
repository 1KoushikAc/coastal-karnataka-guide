// src/components/PrimaryButton.tsx
// =============================================================================
// PrimaryButton — Standardized Editorial Action Button (M11)
// =============================================================================
// Main CTA button for the Coastal Karnataka Guide.
// Supports:
//   - 'default': Coastal Navy background with crisp white typography.
//   - 'inverted': White background with Coastal Navy typography and subtle border.
//   - 52dp minimum touch target meeting WCAG AAA requirements.
//   - Dynamic scaling with accessibility limits to maintain layout integrity.
// =============================================================================

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import { Colors, Radius, Spacing, Typography, Shadow } from '../theme';

export type ButtonVariant = 'default' | 'inverted';

export interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  style?: ViewStyle;
  labelStyle?: TextStyle;
}

export function PrimaryButton({
  label,
  onPress,
  variant = 'default',
  loading = false,
  disabled = false,
  accessibilityLabel,
  accessibilityHint,
  style,
  labelStyle,
}: PrimaryButtonProps): React.JSX.Element {
  const isInverted = variant === 'inverted';
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isInverted ? styles.inverted : styles.default,
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.82}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
    >
      {loading ? (
        <ActivityIndicator
          color={isInverted ? Colors.primary : Colors.white}
          size="small"
        />
      ) : (
        <Text
          style={[
            styles.label,
            isInverted ? styles.labelInverted : styles.labelDefault,
            labelStyle,
          ]}
          maxFontSizeMultiplier={1.3}
          numberOfLines={1}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: Radius.md,
    paddingVertical: Spacing.md - 2,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    borderWidth: 1,
    borderColor: 'transparent',
    ...Shadow.sm,
  },
  default: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primaryDark,
  },
  inverted: {
    backgroundColor: Colors.surfaceElevated,
    borderColor: Colors.borderStrong,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    ...Typography.button,
  },
  labelDefault: {
    color: Colors.white,
  },
  labelInverted: {
    color: Colors.primary,
  },
});
