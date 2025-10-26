import React, { useRef, useState } from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useTheme } from './Theme/useTheme';

export type OTPInputProps = {
  length?: number;
  value: string;
  onChangeText: (text: string) => void;
  label?: string;
  error?: string;
  disabled?: boolean;
};

export const OTPInput = ({
  length = 6,
  value,
  onChangeText,
  label,
  error,
  disabled = false,
}: OTPInputProps) => {
  const { theme } = useTheme();
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  // Ensure value is always a string with the correct length
  const digits = value.padEnd(length, ' ').split('').slice(0, length);

  const handleChangeText = (text: string, index: number) => {
    // Remove non-numeric characters
    const numericText = text.replace(/[^0-9]/g, '');

    if (numericText === '') {
      // Handle backspace
      const newValue = digits.map((d, i) => (i === index ? '' : d)).join('');
      onChangeText(newValue.trim());

      // Move to previous input
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
      return;
    }

    // Handle paste (multiple digits)
    if (numericText.length > 1) {
      const pastedDigits = numericText.slice(0, length).split('');
      const newDigits = [...digits];

      pastedDigits.forEach((digit, i) => {
        if (index + i < length) {
          newDigits[index + i] = digit;
        }
      });

      const newValue = newDigits.join('').trim();
      onChangeText(newValue);

      // Focus on next empty box or last box
      const nextEmptyIndex = newDigits.findIndex((d, i) => i >= index && d === ' ');
      if (nextEmptyIndex !== -1 && nextEmptyIndex < length) {
        inputRefs.current[nextEmptyIndex]?.focus();
      } else {
        inputRefs.current[length - 1]?.focus();
      }
      return;
    }

    // Handle single digit input
    const newDigits = [...digits];
    newDigits[index] = numericText;
    const newValue = newDigits.join('').trim();
    onChangeText(newValue);

    // Move to next input
    if (index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && digits[index] === ' ') {
      // If current box is empty and backspace is pressed, go to previous
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  return (
    <View style={styles.container}>
      {label && (
        <Text
          style={[
            styles.label,
            {
              color: error ? theme.colors.error : theme.colors.text,
              fontSize: theme.typography.fontSizes.sm,
              marginBottom: theme.spacing.sm,
              fontWeight: theme.typography.fontWeights.medium,
            },
          ]}>
          {label}
        </Text>
      )}

      <View style={styles.inputContainer}>
        {digits.map((digit, index) => {
          const isFocused = focusedIndex === index;
          const hasValue = digit !== ' ';

          return (
            <TouchableOpacity
              key={index}
              activeOpacity={0.7}
              onPress={() => {
                if (!disabled) {
                  inputRefs.current[index]?.focus();
                }
              }}
              style={[
                styles.digitBox,
                {
                  borderWidth: 2,
                  borderColor: error
                    ? theme.colors.error
                    : isFocused
                      ? theme.colors.primary
                      : hasValue
                        ? theme.colors.border
                        : theme.colors.border,
                  backgroundColor: disabled ? theme.colors.disabled : theme.colors.background,
                  borderRadius: theme.borderRadius.md,
                },
                isFocused && {
                  borderColor: theme.colors.primary,
                  ...theme.shadows.sm,
                },
              ]}>
              <TextInput
                ref={(ref) => {
                  inputRefs.current[index] = ref;
                }}
                style={[
                  styles.digitInput,
                  {
                    color: theme.colors.text,
                    fontSize: theme.typography.fontSizes.xl,
                    fontWeight: theme.typography.fontWeights.bold,
                  },
                ]}
                value={digit === ' ' ? '' : digit}
                onChangeText={(text) => handleChangeText(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                onFocus={() => setFocusedIndex(index)}
                onBlur={() => setFocusedIndex(null)}
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
                editable={!disabled}
                caretHidden
              />
            </TouchableOpacity>
          );
        })}
      </View>

      {error && (
        <Text
          style={[
            styles.errorText,
            {
              color: theme.colors.error,
              fontSize: theme.typography.fontSizes.xs,
              marginTop: theme.spacing.xs,
            },
          ]}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    // Dynamic styles applied inline
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  digitBox: {
    flex: 1,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  digitInput: {
    width: '100%',
    height: '100%',
    textAlign: 'center',
    padding: 0,
  },
  errorText: {
    // Dynamic styles applied inline
  },
});
