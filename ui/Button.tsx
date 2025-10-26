import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacityProps,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useTheme } from './Theme/useTheme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = TouchableOpacityProps & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
  textStyle?: TextStyle;
};

export const Button = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = true,
  disabled,
  children,
  style,
  textStyle,
  ...props
}: ButtonProps) => {
  const { theme } = useTheme();

  // Size configurations
  const sizeStyles: Record<ButtonSize, { padding: number; fontSize: number }> = {
    sm: { padding: theme.spacing.sm, fontSize: theme.typography.fontSizes.sm },
    md: { padding: theme.spacing.md, fontSize: theme.typography.fontSizes.md },
    lg: { padding: theme.spacing.lg, fontSize: theme.typography.fontSizes.lg },
  };

  // Variant styles
  const getVariantStyles = (): {
    container: ViewStyle;
    text: TextStyle;
  } => {
    const isDisabled = disabled || loading;

    switch (variant) {
      case 'primary':
        return {
          container: {
            backgroundColor: isDisabled ? theme.colors.disabled : theme.colors.primary,
          },
          text: {
            color: '#FFFFFF',
          },
        };
      case 'secondary':
        return {
          container: {
            backgroundColor: isDisabled ? theme.colors.disabled : theme.colors.secondary,
          },
          text: {
            color: '#FFFFFF',
          },
        };
      case 'outline':
        return {
          container: {
            backgroundColor: 'transparent',
            borderWidth: 1,
            borderColor: isDisabled ? theme.colors.disabled : theme.colors.border,
          },
          text: {
            color: isDisabled ? theme.colors.textDisabled : theme.colors.primary,
          },
        };
      case 'ghost':
        return {
          container: {
            backgroundColor: 'transparent',
          },
          text: {
            color: isDisabled ? theme.colors.textDisabled : theme.colors.primary,
          },
        };
      case 'danger':
        return {
          container: {
            backgroundColor: isDisabled ? theme.colors.disabled : theme.colors.error,
          },
          text: {
            color: '#FFFFFF',
          },
        };
      default:
        return {
          container: { backgroundColor: theme.colors.primary },
          text: { color: '#FFFFFF' },
        };
    }
  };

  const variantStyles = getVariantStyles();
  const currentSize = sizeStyles[size];

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          paddingVertical: currentSize.padding,
          paddingHorizontal: currentSize.padding * 2,
          borderRadius: theme.borderRadius.md,
        },
        fullWidth && { width: '100%' },
        variantStyles.container,
        disabled && styles.disabled,
        style,
      ]}
      disabled={disabled || loading}
      {...props}>
      {loading ? (
        <ActivityIndicator color={variantStyles.text.color} size="small" />
      ) : (
        <Text
          style={[
            styles.text,
            {
              fontSize: currentSize.fontSize,
              fontWeight: theme.typography.fontWeights.semibold,
            },
            variantStyles.text,
            textStyle,
          ]}>
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  text: {
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
});
