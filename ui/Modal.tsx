import React, { useEffect, useRef } from 'react';
import {
  View,
  Modal as RNModal,
  StyleSheet,
  Animated,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './Theme/useTheme';

type ModalPosition = 'center' | 'bottom';

export type ModalProps = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  position?: ModalPosition;
  closeOnBackdropPress?: boolean;
  showBackdrop?: boolean;
  backdropOpacity?: number;
  title?: string;
  showCloseButton?: boolean;
};

export const Modal = ({
  visible,
  onClose,
  children,
  position = 'center',
  closeOnBackdropPress = true,
  showBackdrop = true,
  backdropOpacity = 0.7,
  title,
  showCloseButton = true,
}: ModalProps) => {
  const { theme } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const slideAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (visible) {
      // Open animations
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        position === 'center'
          ? Animated.spring(scaleAnim, {
              toValue: 1,
              tension: 50,
              friction: 7,
              useNativeDriver: true,
            })
          : Animated.spring(slideAnim, {
              toValue: 0,
              tension: 50,
              friction: 7,
              useNativeDriver: true,
            }),
      ]).start();
    } else {
      // Close animations
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        position === 'center'
          ? Animated.timing(scaleAnim, {
              toValue: 0.9,
              duration: 150,
              useNativeDriver: true,
            })
          : Animated.timing(slideAnim, {
              toValue: 300,
              duration: 150,
              useNativeDriver: true,
            }),
      ]).start();
    }
  }, [visible, fadeAnim, scaleAnim, slideAnim, position]);

  const handleBackdropPress = () => {
    if (closeOnBackdropPress) {
      onClose();
    }
  };

  const getContentStyle = () => {
    if (position === 'center') {
      return {
        transform: [{ scale: scaleAnim }],
      };
    }
    return {
      transform: [{ translateY: slideAnim }],
    };
  };

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Backdrop */}
        {showBackdrop && (
          <TouchableWithoutFeedback onPress={handleBackdropPress}>
            <Animated.View
              style={[
                styles.backdrop,
                {
                  backgroundColor: `rgba(0, 0, 0, ${backdropOpacity})`,
                  opacity: fadeAnim,
                },
              ]}
            />
          </TouchableWithoutFeedback>
        )}

        {/* Content Container */}
        <View
          style={[
            styles.contentContainer,
            position === 'center' ? styles.centerPosition : styles.bottomPosition,
          ]}>
          <TouchableWithoutFeedback>
            <Animated.View
              style={[
                styles.content,
                {
                  backgroundColor: theme.colors.card,
                  borderRadius: theme.borderRadius.lg,
                },
                position === 'center' && styles.centerContent,
                position === 'bottom' && styles.bottomContent,
                theme.shadows.lg,
                getContentStyle(),
              ]}>
              {/* Header with title and close button */}
              {(title || showCloseButton) && (
                <View
                  style={[
                    styles.header,
                    {
                      borderBottomWidth: 1,
                      borderBottomColor: theme.colors.border,
                      paddingHorizontal: theme.spacing.lg,
                      paddingVertical: theme.spacing.md,
                    },
                  ]}>
                  {title && (
                    <Text
                      style={{
                        fontSize: theme.typography.fontSizes.xl,
                        fontWeight: theme.typography.fontWeights.bold,
                        color: theme.colors.textSecondary,
                        flex: 1,
                      }}>
                      {title}
                    </Text>
                  )}
                  {showCloseButton && (
                    <TouchableOpacity
                      onPress={onClose}
                      style={styles.closeButton}
                      activeOpacity={0.7}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                      <Ionicons name="close" size={24} color={theme.colors.textSecondary} />
                    </TouchableOpacity>
                  )}
                </View>
              )}

              {/* Content */}
              <View style={styles.childrenContainer}>{children}</View>
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </KeyboardAvoidingView>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  contentContainer: {
    flex: 1,
  },
  centerPosition: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  bottomPosition: {
    justifyContent: 'flex-end',
  },
  content: {
    width: '100%',
    maxWidth: 500,
  },
  centerContent: {
    maxHeight: '80%',
  },
  bottomContent: {
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closeButton: {
    padding: 4,
    marginLeft: 12,
  },
  childrenContainer: {
    // Children will be wrapped here
  },
});
