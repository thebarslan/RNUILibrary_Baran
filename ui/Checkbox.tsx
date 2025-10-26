import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './Theme/useTheme';

type CheckboxSize = 'sm' | 'md' | 'lg';

export type CheckboxProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  label?: string;
  size?: CheckboxSize;
  disabled?: boolean;
  error?: string;
  labelPosition?: 'left' | 'right';
};

export const Checkbox = ({
  value,
  onValueChange,
  label,
  size = 'md',
  disabled = false,
  error,
  labelPosition = 'right',
}: CheckboxProps) => {
  const { theme } = useTheme();

  // Size configurations
  const sizeConfig: Record<CheckboxSize, { boxSize: number; iconSize: number; fontSize: number }> =
    {
      sm: {
        boxSize: 18,
        iconSize: 14,
        fontSize: theme.typography.fontSizes.sm,
      },
      md: {
        boxSize: 22,
        iconSize: 16,
        fontSize: theme.typography.fontSizes.md,
      },
      lg: {
        boxSize: 26,
        iconSize: 18,
        fontSize: theme.typography.fontSizes.lg,
      },
    };

  const currentSize = sizeConfig[size];

  const handlePress = () => {
    if (!disabled) {
      onValueChange(!value);
    }
  };

  const checkboxBox = (
    <View
      style={[
        styles.checkbox,
        {
          width: currentSize.boxSize,
          height: currentSize.boxSize,
          borderRadius: theme.borderRadius.sm,
          borderWidth: 2,
          borderColor: error
            ? theme.colors.error
            : value
              ? theme.colors.primary
              : theme.colors.border,
          backgroundColor: value
            ? theme.colors.primary
            : disabled
              ? theme.colors.disabled
              : 'transparent',
        },
        disabled && styles.disabled,
      ]}>
      {value && <Ionicons name="checkmark" size={currentSize.iconSize} color="#FFFFFF" />}
    </View>
  );

  const labelText = label && (
    <Text
      style={[
        styles.label,
        {
          fontSize: currentSize.fontSize,
          color: error
            ? theme.colors.error
            : disabled
              ? theme.colors.textDisabled
              : theme.colors.text,
          fontWeight: theme.typography.fontWeights.normal,
          marginLeft: labelPosition === 'right' ? theme.spacing.sm : 0,
          marginRight: labelPosition === 'left' ? theme.spacing.sm : 0,
        },
      ]}>
      {label}
    </Text>
  );

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        style={[
          styles.container,
          {
            opacity: disabled ? 0.6 : 1,
          },
        ]}
        onPress={handlePress}
        disabled={disabled}
        activeOpacity={0.7}>
        {labelPosition === 'left' && labelText}
        {checkboxBox}
        {labelPosition === 'right' && labelText}
      </TouchableOpacity>

      {error && (
        <Text
          style={[
            styles.errorText,
            {
              color: theme.colors.error,
              fontSize: theme.typography.fontSizes.xs,
              marginTop: theme.spacing.xs,
            },
          ]}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    // Container for checkbox and error
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    // Dynamic styles applied inline
  },
  errorText: {
    // Dynamic styles applied inline
  },
  disabled: {
    // Handled by opacity in container
  },
});
