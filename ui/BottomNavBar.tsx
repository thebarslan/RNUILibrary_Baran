import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './Theme/useTheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type NavItem = {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  badge?: number | string;
};

export type BottomNavBarProps = {
  items: NavItem[];
  activeKey: string;
  onItemPress: (key: string) => void;
  showLabels?: boolean;
  style?: ViewStyle;
};

export const BottomNavBar = ({
  items,
  activeKey,
  onItemPress,
  showLabels = true,
  style,
}: BottomNavBarProps) => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          borderTopWidth: 1,
          borderTopColor: theme.colors.border,
          paddingBottom: insets.bottom > 0 ? insets.bottom : theme.spacing.sm,
          paddingTop: theme.spacing.sm,
        },
        theme.shadows.lg,
        style,
      ]}>
      {items.map((item) => {
        const isActive = item.key === activeKey;
        const iconColor = isActive ? theme.colors.primary : theme.colors.textSecondary;
        const textColor = isActive ? theme.colors.primary : theme.colors.textSecondary;

        return (
          <TouchableOpacity
            key={item.key}
            style={styles.item}
            onPress={() => onItemPress(item.key)}
            activeOpacity={0.7}>
            <View style={styles.iconContainer}>
              <Ionicons name={item.icon} size={26} color={iconColor} />

              {/* Badge */}
              {item.badge !== undefined && (
                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor: theme.colors.error,
                      minWidth: typeof item.badge === 'number' && item.badge > 99 ? 24 : 18,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.badgeText,
                      {
                        fontSize: theme.typography.fontSizes.xs,
                        color: '#FFFFFF',
                        fontWeight: theme.typography.fontWeights.bold,
                      },
                    ]}>
                    {typeof item.badge === 'number' && item.badge > 99 ? '99+' : item.badge}
                  </Text>
                </View>
              )}
            </View>

            {showLabels && (
              <Text
                style={[
                  styles.label,
                  {
                    color: textColor,
                    fontSize: theme.typography.fontSizes.xs,
                    fontWeight: isActive
                      ? theme.typography.fontWeights.semibold
                      : theme.typography.fontWeights.normal,
                    marginTop: theme.spacing.xs / 2,
                  },
                ]}>
                {item.label}
              </Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  iconContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    // Dynamic styles applied inline
  },
  label: {
    // Dynamic styles applied inline
  },
});
