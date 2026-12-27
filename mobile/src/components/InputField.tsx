// src/components/InputField.tsx
// =============================================================================
// InputField — Standardized Editorial Form Input (M11)
// =============================================================================
// Clean, accessible text input with label, helper text, and error states.
// Standardized touch target (> 48dp) and contrast.
// =============================================================================

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme';

export interface InputFieldProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  containerStyle?: ViewStyle;
}

export function InputField({
  label,
  helperText,
  errorMessage,
  containerStyle,
  onFocus,
  onBlur,
  ...inputProps
}: InputFieldProps): React.JSX.Element {
  const [isFocused, setIsFocused] = useState(false);
  const hasError = Boolean(errorMessage);

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text
          style={[styles.label, hasError && styles.labelError]}
          maxFontSizeMultiplier={1.3}
        >
          {label}
        </Text>
      ) : null}

      <TextInput
        style={[
          styles.input,
          isFocused && styles.inputFocused,
          hasError && styles.inputError,
        ]}
        placeholderTextColor={Colors.textTertiary}
        selectionColor={Colors.primary}
        onFocus={(e) => {
          setIsFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur?.(e);
        }}
        accessibilityLabel={label ?? inputProps.placeholder}
        aria-invalid={hasError}
        {...inputProps}
      />

      {hasError ? (
        <Text style={styles.errorText} maxFontSizeMultiplier={1.2}>
          {errorMessage}
        </Text>
      ) : helperText ? (
        <Text style={styles.helperText} maxFontSizeMultiplier={1.2}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
    width: '100%',
  },
  label: {
    ...Typography.label,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  labelError: {
    color: Colors.error,
  },
  input: {
    minHeight: 48,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  inputFocused: {
    backgroundColor: Colors.surfaceElevated,
    borderColor: Colors.primary,
    borderWidth: 1.5,
  },
  inputError: {
    borderColor: Colors.error,
    borderWidth: 1.5,
  },
  helperText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xxs + 2,
  },
  errorText: {
    ...Typography.caption,
    color: Colors.error,
    marginTop: Spacing.xxs + 2,
    fontWeight: '600',
  },
});
