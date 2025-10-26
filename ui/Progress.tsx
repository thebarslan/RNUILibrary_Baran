import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, ViewStyle } from 'react-native';
import { useTheme } from './Theme/useTheme';

type ProgressVariant = 'primary' | 'success' | 'error' | 'warning' | 'info';
type ProgressSize = 'sm' | 'md' | 'lg';

export type ProgressProps = {
  value: number; // 0-100
  variant?: ProgressVariant;
  size?: ProgressSize;
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
  indeterminate?: boolean; // For loading animation
  style?: ViewStyle;
};

export const Progress = ({
  value,
  variant = 'primary',
  size = 'md',
  showLabel = false,
  label,
  animated = true,
  indeterminate = false,
  style,
}: ProgressProps) => {
  const { theme } = useTheme();
  const animatedValue = useRef(new Animated.Value(0)).current;
  const indeterminateAnim = useRef(new Animated.Value(0)).current;

  // Size configurations
  const sizeStyles: Record<ProgressSize, { height: number; fontSize: number }> = {
    sm: {
      height: 4,
      fontSize: theme.typography.fontSizes.xs,
    },
    md: {
      height: 8,
      fontSize: theme.typography.fontSizes.sm,
    },
    lg: {
      height: 12,
      fontSize: theme.typography.fontSizes.md,
    },
  };

  const currentSize = sizeStyles[size];

  // Variant colors
  const variantColors: Record<ProgressVariant, string> = {
    primary: theme.colors.primary,
    success: theme.colors.success,
    error: theme.colors.error,
    warning: theme.colors.warning,
    info: theme.colors.info,
  };

  const progressColor = variantColors[variant];

  // Clamp value between 0 and 100
  const clampedValue = Math.min(Math.max(value, 0), 100);

  useEffect(() => {
    if (indeterminate) {
      // Indeterminate animation (loading)
      Animated.loop(
        Animated.sequence([
          Animated.timing(indeterminateAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(indeterminateAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else if (animated) {
      // Animated progress
      Animated.timing(animatedValue, {
        toValue: clampedValue,
        duration: 500,
        useNativeDriver: false,
      }).start();
    } else {
      // Instant progress
      animatedValue.setValue(clampedValue);
    }
  }, [clampedValue, animated, indeterminate]);

  const progressWidth = indeterminate
    ? '30%'
    : animatedValue.interpolate({
        inputRange: [0, 100],
        outputRange: ['0%', '100%'],
      });

  const indeterminateTranslate = indeterminateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 300],
  });

  return (
    <View style={[styles.container, style]}>
      {/* Label */}
      {(showLabel || label) && (
        <View style={styles.labelContainer}>
          <Text
            style={[
              styles.label,
              {
                fontSize: currentSize.fontSize,
                color: theme.colors.text,
                fontWeight: theme.typography.fontWeights.medium,
              },
            ]}>
            {label || `${Math.round(clampedValue)}%`}
          </Text>
        </View>
      )}

      {/* Progress bar */}
      <View
        style={[
          styles.track,
          {
            height: currentSize.height,
            backgroundColor: theme.colors.border,
            borderRadius: currentSize.height / 2,
          },
        ]}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: progressWidth,
              backgroundColor: progressColor,
              borderRadius: currentSize.height / 2,
              transform: indeterminate ? [{ translateX: indeterminateTranslate }] : [],
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    marginBottom: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    // Dynamic styles applied inline
  },
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
