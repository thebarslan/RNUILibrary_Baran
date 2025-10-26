import React from 'react';
import { View, StyleSheet, ViewProps, ViewStyle } from 'react-native';
import { useTheme } from './Theme/useTheme';

type CardVariant = 'elevated' | 'outlined' | 'filled';

export type CardProps = ViewProps & {
  variant?: CardVariant;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children: React.ReactNode;
};

export const Card = ({
  variant = 'elevated',
  padding = 'md',
  children,
  style,
  ...props
}: CardProps) => {
  const { theme } = useTheme();

  // Padding configurations
  const paddingStyles: Record<string, number> = {
    none: 0,
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg,
  };

  // Variant styles
  const getVariantStyles = (): ViewStyle => {
    switch (variant) {
      case 'elevated':
        return {
          backgroundColor: theme.colors.card,
          ...theme.shadows.md,
        };
      case 'outlined':
        return {
          backgroundColor: theme.colors.card,
          borderWidth: 1,
          borderColor: theme.colors.border,
        };
      case 'filled':
        return {
          backgroundColor: theme.colors.surface,
        };
      default:
        return {
          backgroundColor: theme.colors.card,
          ...theme.shadows.md,
        };
    }
  };

  const variantStyles = getVariantStyles();
  const currentPadding = paddingStyles[padding];

  return (
    <View
      style={[
        styles.container,
        {
          borderRadius: theme.borderRadius.lg,
          padding: currentPadding,
        },
        variantStyles,
        style,
      ]}
      {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
});
