import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Animated, ViewStyle } from 'react-native';
import { useTheme } from './Theme/useTheme';

type ToggleSize = 'sm' | 'md' | 'lg';

export type ToggleProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  size?: ToggleSize;
  label?: string;
  labelPosition?: 'left' | 'right';
  disabled?: boolean;
  activeColor?: string;
  inactiveColor?: string;
};

export const Toggle = ({
  value,
  onValueChange,
  size = 'md',
  label,
  labelPosition = 'left',
  disabled = false,
  activeColor,
  inactiveColor,
}: ToggleProps) => {
  const { theme } = useTheme();
  const animatedValue = React.useRef(new Animated.Value(value ? 1 : 0)).current;

  React.useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: value ? 1 : 0,
      useNativeDriver: true,
      friction: 8,
      tension: 40,
    }).start();
  }, [value, animatedValue]);

  // Size configurations
  const sizeConfig: Record<
    ToggleSize,
    { width: number; height: number; thumbSize: number; padding: number }
  > = {
    sm: { width: 40, height: 24, thumbSize: 18, padding: 3 },
    md: { width: 50, height: 30, thumbSize: 24, padding: 3 },
    lg: { width: 60, height: 36, thumbSize: 30, padding: 3 },
  };

  const currentSize = sizeConfig[size];

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [
      currentSize.padding,
      currentSize.width - currentSize.thumbSize - currentSize.padding,
    ],
  });

  const backgroundColor = value
    ? activeColor || theme.colors.primary
    : inactiveColor || theme.colors.disabled;

  const handlePress = () => {
    if (!disabled) {
      onValueChange(!value);
    }
  };

  const toggleSwitch = (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      disabled={disabled}
      style={[disabled && styles.disabledContainer]}>
      <View
        style={[
          styles.track,
          {
            width: currentSize.width,
            height: currentSize.height,
            backgroundColor,
            borderRadius: currentSize.height / 2,
          },
        ]}>
        <Animated.View
          style={[
            styles.thumb,
            {
              width: currentSize.thumbSize,
              height: currentSize.thumbSize,
              borderRadius: currentSize.thumbSize / 2,
              backgroundColor: theme.colors.background,
              transform: [{ translateX }],
            },
            theme.shadows.sm,
          ]}
        />
      </View>
    </TouchableOpacity>
  );

  if (label) {
    return (
      <View style={styles.container}>
        {labelPosition === 'left' && (
          <Text
            style={[
              styles.label,
              {
                color: disabled ? theme.colors.textDisabled : theme.colors.text,
                fontSize: theme.typography.fontSizes.md,
                marginRight: theme.spacing.md,
              },
            ]}>
            {label}
          </Text>
        )}

        {toggleSwitch}

        {labelPosition === 'right' && (
          <Text
            style={[
              styles.label,
              {
                color: disabled ? theme.colors.textDisabled : theme.colors.text,
                fontSize: theme.typography.fontSizes.md,
                marginLeft: theme.spacing.md,
              },
            ]}>
            {label}
          </Text>
        )}
      </View>
    );
  }

  return toggleSwitch;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  track: {
    justifyContent: 'center',
  },
  thumb: {
    position: 'absolute',
  },
  label: {
    fontWeight: '500',
  },
  disabledContainer: {
    opacity: 0.5,
  },
});
