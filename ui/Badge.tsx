import React from 'react';
import { View, Text, StyleSheet, ViewProps, TextStyle, ViewStyle } from 'react-native';
import { useTheme } from './Theme/useTheme';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
type BadgeSize = 'sm' | 'md' | 'lg';

export type BadgeProps = ViewProps & {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: React.ReactNode;
  outlined?: boolean;
};

export const Badge = ({
  variant = 'primary',
  size = 'md',
  children,
  outlined = false,
  style,
  ...props
}: BadgeProps) => {
  const { theme } = useTheme();

  // Size configurations
  const sizeStyles: Record<
    BadgeSize,
    { paddingVertical: number; paddingHorizontal: number; fontSize: number }
  > = {
    sm: {
      paddingVertical: theme.spacing.xs,
      paddingHorizontal: theme.spacing.sm,
      fontSize: theme.typography.fontSizes.xs,
    },
    md: {
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      fontSize: theme.typography.fontSizes.sm,
    },
    lg: {
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.lg,
      fontSize: theme.typography.fontSizes.md,
    },
  };

  // Variant styles
  const getVariantStyles = (): {
    container: ViewStyle;
    text: TextStyle;
  } => {
    const variantColors: Record<
      BadgeVariant,
      { background: string; text: string; border: string }
    > = {
      primary: {
        background: theme.colors.primary,
        text: '#FFFFFF',
        border: theme.colors.primary,
      },
      secondary: {
        background: theme.colors.secondary,
        text: '#FFFFFF',
        border: theme.colors.border,
      },
      success: {
        background: theme.colors.success,
        text: '#FFFFFF',
        border: theme.colors.success,
      },
      warning: {
        background: theme.colors.warning,
        text: '#FFFFFF',
        border: theme.colors.warning,
      },
      error: {
        background: theme.colors.error,
        text: '#FFFFFF',
        border: theme.colors.error,
      },
      info: {
        background: theme.colors.info,
        text: '#FFFFFF',
        border: theme.colors.info,
      },
    };

    const colors = variantColors[variant];

    if (outlined) {
      return {
        container: {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: colors.border,
        },
        text: {
          color: colors.background,
        },
      };
    }

    return {
      container: {
        backgroundColor: colors.background,
      },
      text: {
        color: colors.text,
      },
    };
  };

  const variantStyles = getVariantStyles();
  const currentSize = sizeStyles[size];

  return (
    <View
      style={[
        styles.container,
        {
          paddingVertical: currentSize.paddingVertical,
          paddingHorizontal: currentSize.paddingHorizontal,
          borderRadius: theme.borderRadius.full,
        },
        variantStyles.container,
        style,
      ]}
      {...props}>
      <Text
        style={[
          styles.text,
          {
            fontSize: currentSize.fontSize,
            fontWeight: theme.typography.fontWeights.semibold,
          },
          variantStyles.text,
        ]}>
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  text: {
    textAlign: 'center',
  },
});
