import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './Theme/useTheme';

type AlertVariant = 'success' | 'error' | 'warning' | 'info';

export type AlertProps = {
  message: string;
  variant?: AlertVariant;
  onClose?: () => void;
  showCloseButton?: boolean;
};

export const Alert = ({
  message,
  variant = 'info',
  onClose,
  showCloseButton = true,
}: AlertProps) => {
  const { theme } = useTheme();

  const variantConfig: Record<
    AlertVariant,
    { icon: string; color: string; backgroundColor: string; borderColor: string }
  > = {
    success: {
      icon: 'checkmark-circle',
      color: theme.colors.success,
      backgroundColor: theme.colors.success + '15',
      borderColor: theme.colors.success,
    },
    error: {
      icon: 'close-circle',
      color: theme.colors.error,
      backgroundColor: theme.colors.error + '15',
      borderColor: theme.colors.error,
    },
    warning: {
      icon: 'warning',
      color: theme.colors.warning,
      backgroundColor: theme.colors.warning + '15',
      borderColor: theme.colors.warning,
    },
    info: {
      icon: 'information-circle',
      color: theme.colors.info,
      backgroundColor: theme.colors.info + '15',
      borderColor: theme.colors.info,
    },
  };

  const config = variantConfig[variant];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: config.backgroundColor,
          borderWidth: 1,
          borderColor: config.borderColor,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.md,
        },
      ]}>
      {/* Icon */}
      <View style={styles.iconContainer}>
        <Ionicons name={config.icon as any} size={20} color={config.color} />
      </View>

      {/* Message */}
      <Text
        style={[
          styles.message,
          {
            flex: 1,
            fontSize: theme.typography.fontSizes.sm,
            color: theme.colors.text,
            marginHorizontal: theme.spacing.sm,
          },
        ]}>
        {message}
      </Text>

      {/* Close Button */}
      {showCloseButton && onClose && (
        <TouchableOpacity
          onPress={onClose}
          style={styles.closeButton}
          activeOpacity={0.7}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="close" size={18} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  message: {
    // Styles applied inline
  },
  closeButton: {
    padding: 4,
  },
});
