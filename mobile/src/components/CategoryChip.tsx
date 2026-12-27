// src/components/CategoryChip.tsx
// =============================================================================
// CategoryChip — Standardized Interactive Selector Chip (M11)
// =============================================================================
// Selectable chip used for filtering themes, interests, and itinerary choices.
// Ensures accessible touch target (> 44dp), clean contrast, and clear state.
// =============================================================================

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme';

export interface CategoryChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  icon?: string;
  disabled?: boolean;
  style?: ViewStyle;
  labelStyle?: TextStyle;
}

export function CategoryChip({
  label,
  selected,
  onPress,
  icon,
  disabled = false,
  style,
  labelStyle,
}: CategoryChipProps): React.JSX.Element {
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        selected ? styles.chipSelected : styles.chipUnselected,
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.78}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected, disabled }}
      accessibilityLabel={`${label}${selected ? ', selected' : ''}`}
    >
      {icon ? (
        <Text style={styles.icon} accessibilityElementsHidden>
          {icon}
        </Text>
      ) : null}
      <Text
        style={[
          styles.label,
          selected ? styles.labelSelected : styles.labelUnselected,
          labelStyle,
        ]}
        maxFontSizeMultiplier={1.3}
        numberOfLines={1}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    minHeight: 44,
    gap: 6,
    alignSelf: 'flex-start',
  },
  chipUnselected: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
  },
  chipSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primaryDark,
  },
  disabled: {
    opacity: 0.5,
  },
  icon: {
    fontSize: 16,
  },
  label: {
    ...Typography.label,
    fontSize: 13,
  },
  labelUnselected: {
    color: Colors.textPrimary,
  },
  labelSelected: {
    color: Colors.white,
    fontWeight: '700',
  },
});
