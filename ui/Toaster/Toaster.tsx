import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../Theme/useTheme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export type ToastProps = {
  id: string;
  message: string;
  variant?: ToastVariant;
  duration?: number;
  onDismiss: (id: string) => void;
};

export const Toast = ({
  id,
  message,
  variant = 'info',
  duration = 3000,
  onDismiss,
}: ToastProps) => {
  const { theme } = useTheme();
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const variantConfig: Record<
    ToastVariant,
    { icon: string; color: string; backgroundColor: string }
  > = {
    success: {
      icon: 'checkmark-circle',
      color: theme.colors.success,
      backgroundColor: theme.colors.success,
    },
    error: {
      icon: 'close-circle',
      color: theme.colors.error,
      backgroundColor: theme.colors.error,
    },
    warning: {
      icon: 'warning',
      color: theme.colors.warning,
      backgroundColor: theme.colors.warning,
    },
    info: {
      icon: 'information-circle',
      color: theme.colors.info,
      backgroundColor: theme.colors.info,
    },
  };

  const config = variantConfig[variant];

  useEffect(() => {
    // Enter animation
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto dismiss
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -100,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onDismiss(id);
    });
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY }],
          opacity,
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.md,
          ...theme.shadows.lg,
        },
      ]}>
      {/* Colored bar */}

      {/* Content */}
      <View
        style={[
          styles.content,
          { borderColor: config.color, borderWidth: 1, borderRadius: theme.borderRadius.md },
        ]}>
        {/* Icon */}
        <View style={styles.iconContainer}>
          <Ionicons name={config.icon as any} size={22} color={config.color} />
        </View>

        {/* Message */}
        <Text
          style={[
            styles.message,
            {
              fontSize: theme.typography.fontSizes.sm,
              color: theme.colors.text,
              fontWeight: theme.typography.fontWeights.medium,
            },
          ]}>
          {message}
        </Text>

        {/* Close button */}
        <TouchableOpacity
          onPress={handleDismiss}
          style={styles.closeButton}
          activeOpacity={0.7}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="close" size={20} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH - 40,
    marginHorizontal: 20,
    marginVertical: 8,
    flexDirection: 'row',
    overflow: 'hidden',
  },

  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  iconContainer: {
    marginRight: 12,
  },
  message: {
    flex: 1,
  },
  closeButton: {
    padding: 4,
    marginLeft: 8,
  },
});
