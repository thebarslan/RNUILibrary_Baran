import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './Theme/useTheme';

type InputVariant = 'outline' | 'filled';
type InputSize = 'sm' | 'md' | 'lg';

export type InputProps = TextInputProps & {
  variant?: InputVariant;
  size?: InputSize;
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  search?: boolean;
  onClear?: () => void;
};

export const Input = ({
  variant = 'outline',
  size = 'md',
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  fullWidth = true,
  search = false,
  onClear,
  style,
  editable = true,
  value,
  secureTextEntry,
  ...props
}: InputProps) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // Icon sizes based on input size
  const iconSize = size === 'sm' ? 18 : size === 'lg' ? 24 : 20;

  const isPasswordInput = secureTextEntry === true;

  // Size configurations
  const sizeStyles: Record<InputSize, { padding: number; fontSize: number; height: number }> = {
    sm: {
      padding: theme.spacing.sm,
      fontSize: theme.typography.fontSizes.sm,
      height: 40,
    },
    md: {
      padding: theme.spacing.md,
      fontSize: theme.typography.fontSizes.md,
      height: 48,
    },
    lg: {
      padding: theme.spacing.lg,
      fontSize: theme.typography.fontSizes.lg,
      height: 56,
    },
  };

  // Variant styles
  const getVariantStyles = (): {
    container: ViewStyle;
    input: TextStyle;
  } => {
    const isDisabled = !editable;
    const hasError = !!error;

    const baseContainer: ViewStyle = {
      borderWidth: 1,
      borderRadius: theme.borderRadius.md,
    };

    const baseInput: TextStyle = {
      color: theme.colors.text,
    };

    if (variant === 'filled') {
      return {
        container: {
          ...baseContainer,
          backgroundColor: isDisabled ? theme.colors.disabled : theme.colors.surface,
          borderColor: hasError
            ? theme.colors.error
            : isFocused
              ? theme.colors.primary
              : theme.colors.surface,
        },
        input: baseInput,
      };
    }

    // outline variant (default)
    return {
      container: {
        ...baseContainer,
        backgroundColor: isDisabled ? theme.colors.disabled : theme.colors.background,
        borderColor: hasError
          ? theme.colors.error
          : isFocused
            ? theme.colors.primary
            : theme.colors.border,
      },
      input: baseInput,
    };
  };

  const variantStyles = getVariantStyles();
  const currentSize = sizeStyles[size];

  // Determine final left and right icons
  const finalLeftIcon = search ? (
    <Ionicons name="search" size={iconSize} color={theme.colors.textSecondary} />
  ) : (
    leftIcon
  );

  // Right icon priority: password toggle > search clear > custom icon
  let finalRightIcon = rightIcon;

  if (isPasswordInput) {
    // Password visibility toggle
    finalRightIcon = (
      <TouchableOpacity
        onPress={() => setIsPasswordVisible(!isPasswordVisible)}
        style={styles.clearButton}
        activeOpacity={0.6}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <Ionicons
          name={isPasswordVisible ? 'eye' : 'eye-off'}
          size={iconSize}
          color={theme.colors.textSecondary}
        />
      </TouchableOpacity>
    );
  } else if (search && value && typeof value === 'string' && value.length > 0) {
    // Search clear button
    finalRightIcon = (
      <TouchableOpacity
        onPress={onClear}
        style={styles.clearButton}
        activeOpacity={0.6}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <Ionicons name="close-circle" size={iconSize} color={theme.colors.textSecondary} />
      </TouchableOpacity>
    );
  }

  return (
    <View style={[styles.wrapper, fullWidth && styles.fullWidth]}>
      {label && (
        <Text
          style={[
            styles.label,
            {
              color: error ? theme.colors.error : theme.colors.text,
              fontSize: theme.typography.fontSizes.sm,
              marginBottom: theme.spacing.xs,
              fontWeight: theme.typography.fontWeights.medium,
            },
          ]}>
          {label}
        </Text>
      )}

      <View
        style={[
          styles.container,
          variantStyles.container,
          {
            height: currentSize.height,
            paddingHorizontal: currentSize.padding,
          },
          !editable && styles.disabled,
        ]}>
        {finalLeftIcon && (
          <View style={[styles.icon, { marginRight: theme.spacing.sm }]}>{finalLeftIcon}</View>
        )}

        <TextInput
          style={[
            styles.input,
            variantStyles.input,
            {
              fontSize: currentSize.fontSize,
              paddingVertical: 0,
            },
            style,
          ]}
          placeholderTextColor={theme.colors.placeholder}
          editable={editable}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          value={value}
          secureTextEntry={isPasswordInput && !isPasswordVisible}
          {...props}
        />

        {finalRightIcon && (
          <View style={[styles.icon, { marginLeft: theme.spacing.sm }]}>{finalRightIcon}</View>
        )}
      </View>

      {(error || helperText) && (
        <Text
          style={[
            styles.helperText,
            {
              color: error ? theme.colors.error : theme.colors.textSecondary,
              fontSize: theme.typography.fontSizes.xs,
              marginTop: theme.spacing.xs,
            },
          ]}>
          {error || helperText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: 'auto',
  },
  fullWidth: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
  },
  label: {
    // Dynamic styles applied inline
  },
  helperText: {
    // Dynamic styles applied inline
  },
  icon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
});
