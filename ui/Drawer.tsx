import React, { useEffect, useRef } from 'react';
import {
  View,
  Modal,
  StyleSheet,
  Animated,
  TouchableWithoutFeedback,
  Dimensions,
  PanResponder,
  ScrollView,
  ViewStyle,
} from 'react-native';
import { useTheme } from './Theme/useTheme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

type DrawerPosition = 'left' | 'right';

export type DrawerProps = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  position?: DrawerPosition;
  width?: number;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  closeOnBackdropPress?: boolean;
  showBackdrop?: boolean;
  backdropOpacity?: number;
  closeOnSwipe?: boolean;
  style?: ViewStyle;
};

export const Drawer = ({
  visible,
  onClose,
  children,
  position = 'left',
  width = 280,
  header,
  footer,
  closeOnBackdropPress = true,
  showBackdrop = true,
  backdropOpacity = 0.5,
  closeOnSwipe = true,
  style,
}: DrawerProps) => {
  const { theme } = useTheme();
  const translateX = useRef(new Animated.Value(position === 'left' ? -width : width)).current;
  const backdropOpacityAnim = useRef(new Animated.Value(0)).current;

  // PanResponder for swipe to close
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => closeOnSwipe,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        if (!closeOnSwipe) return false;
        // Only respond to horizontal swipes
        if (position === 'left') {
          return gestureState.dx < -10; // Swipe left to close
        } else {
          return gestureState.dx > 10; // Swipe right to close
        }
      },
      onPanResponderMove: (_, gestureState) => {
        if (!closeOnSwipe) return;

        if (position === 'left') {
          // Left drawer: allow negative movement (swipe left)
          if (gestureState.dx < 0) {
            translateX.setValue(gestureState.dx);
          }
        } else {
          // Right drawer: allow positive movement (swipe right)
          if (gestureState.dx > 0) {
            translateX.setValue(gestureState.dx);
          }
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (!closeOnSwipe) return;

        const shouldClose =
          position === 'left'
            ? gestureState.dx < -width * 0.3 // Swiped left more than 30%
            : gestureState.dx > width * 0.3; // Swiped right more than 30%

        if (shouldClose) {
          onClose();
        } else {
          // Snap back to open position
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
            tension: 50,
            friction: 8,
          }).start();
        }
      },
    })
  ).current;

  useEffect(() => {
    if (visible) {
      // Open animation
      Animated.parallel([
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
          tension: 50,
          friction: 8,
        }),
        Animated.timing(backdropOpacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Close animation
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: position === 'left' ? -width : width,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacityAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, translateX, backdropOpacityAnim, width, position]);

  const handleBackdropPress = () => {
    if (closeOnBackdropPress) {
      onClose();
    }
  };

  return (
    <Modal
      transparent
      visible={visible}
      onRequestClose={onClose}
      animationType="none"
      statusBarTranslucent>
      {/* Backdrop */}
      {showBackdrop && (
        <TouchableWithoutFeedback onPress={handleBackdropPress}>
          <Animated.View
            style={[
              styles.backdrop,
              {
                backgroundColor: `rgba(0, 0, 0, ${backdropOpacity})`,
                opacity: backdropOpacityAnim,
              },
            ]}
          />
        </TouchableWithoutFeedback>
      )}

      {/* Drawer */}
      <Animated.View
        style={[
          styles.drawer,
          {
            width: width,
            backgroundColor: theme.colors.card,
            [position]: 0,
            transform: [{ translateX: translateX }],
          },
          position === 'right' && theme.shadows.lg,
          position === 'left' && theme.shadows.lg,
          style,
        ]}
        {...(closeOnSwipe ? panResponder.panHandlers : {})}>
        {/* Header */}
        {header && (
          <View
            style={[
              styles.header,
              {
                borderBottomWidth: 1,
                borderBottomColor: theme.colors.border,
                paddingHorizontal: theme.spacing.lg,
                paddingVertical: theme.spacing.lg,
              },
            ]}>
            {header}
          </View>
        )}

        {/* Content */}
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.md,
          }}>
          {children}
        </ScrollView>

        {/* Footer */}
        {footer && (
          <View
            style={[
              styles.footer,
              {
                borderTopWidth: 1,
                borderTopColor: theme.colors.border,
                paddingHorizontal: theme.spacing.lg,
                paddingVertical: theme.spacing.lg,
              },
            ]}>
            {footer}
          </View>
        )}
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    height: SCREEN_HEIGHT,
  },
  header: {
    // Dynamic styles applied inline
  },
  content: {
    flex: 1,
  },
  footer: {
    // Dynamic styles applied inline
  },
});
