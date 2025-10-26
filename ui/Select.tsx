import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './Theme/useTheme';
import { BottomSheet } from './BottomSheet';
import { Input } from './Input';

export type SelectOption = {
  label: string;
  value: string | number;
};

export type SelectProps = {
  options: SelectOption[];
  value?: string | number;
  onValueChange: (value: string | number) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
};

export const Select = ({
  options,
  value,
  onValueChange,
  placeholder = 'Select an option',
  label,
  error,
  disabled = false,
  size = 'md',
}: SelectProps) => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Size configurations
  const sizeStyles: Record<
    'sm' | 'md' | 'lg',
    { padding: number; fontSize: number; height: number }
  > = {
    sm: {
      padding: theme.spacing.sm,
      fontSize: theme.typography.fontSizes.sm,
      height: 40,
    },
    md: {
      padding: theme.spacing.md,
      fontSize: theme.typography.fontSizes.md,
      height: 48,
    },
    lg: {
      padding: theme.spacing.lg,
      fontSize: theme.typography.fontSizes.lg,
      height: 56,
    },
  };

  const currentSize = sizeStyles[size];

  const selectedOption = options.find((opt) => opt.value === value);

  // Filter options based on search query
  const filteredOptions = useMemo(() => {
    if (!searchQuery.trim()) return options;
    return options.filter((option) =>
      option.label.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [options, searchQuery]);

  const handleSelect = (selectedValue: string | number) => {
    onValueChange(selectedValue);
    setSearchQuery('');
    setIsOpen(false);
  };

  const handleOpen = () => {
    if (!disabled) {
      setSearchQuery('');
      setIsOpen(true);
    }
  };

  const handleClose = () => {
    setSearchQuery('');
    setIsOpen(false);
  };

  return (
    <View style={styles.wrapper}>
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

      <TouchableOpacity
        style={[
          styles.selectButton,
          {
            height: currentSize.height,
            paddingHorizontal: currentSize.padding,
            borderRadius: theme.borderRadius.md,
            borderWidth: 2,
            borderColor: error
              ? theme.colors.error
              : isOpen
                ? theme.colors.primary
                : theme.colors.border,
            backgroundColor: disabled ? theme.colors.disabled : theme.colors.surface,
          },
          isOpen && { ...theme.shadows.sm },
          disabled && styles.disabled,
        ]}
        onPress={handleOpen}
        activeOpacity={0.7}
        disabled={disabled}>
        <View style={styles.selectButtonContent}>
          <Text
            style={[
              styles.selectText,
              {
                fontSize: currentSize.fontSize,
                color: selectedOption ? theme.colors.text : theme.colors.placeholder,
                fontWeight: selectedOption
                  ? theme.typography.fontWeights.medium
                  : theme.typography.fontWeights.normal,
              },
            ]}>
            {selectedOption ? selectedOption.label : placeholder}
          </Text>
          {selectedOption && (
            <View
              style={{
                backgroundColor: theme.colors.primary + '20',
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: theme.borderRadius.sm,
                marginLeft: theme.spacing.xs,
              }}>
              <Ionicons name="checkmark" size={14} color={theme.colors.primary} />
            </View>
          )}
        </View>
        <Ionicons
          name={isOpen ? 'chevron-up' : 'chevron-down'}
          size={22}
          color={isOpen ? theme.colors.primary : theme.colors.textSecondary}
        />
      </TouchableOpacity>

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

      {/* BottomSheet with options */}
      <BottomSheet
        visible={isOpen}
        onClose={handleClose}
        closeOnSwipeDown={false}
        height={Dimensions.get('window').height * 0.75}>
        <View style={styles.sheetContent}>
          {/* Header with title and close button */}
          <View style={styles.sheetHeader}>
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.sheetTitle,
                  {
                    color: theme.colors.text,
                    fontSize: theme.typography.fontSizes.xl,
                    fontWeight: theme.typography.fontWeights.bold,
                  },
                ]}>
                {label || 'Select an option'}
              </Text>
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.fontSizes.sm,
                  marginTop: theme.spacing.xs,
                }}>
                {filteredOptions.length} {filteredOptions.length === 1 ? 'option' : 'options'}
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleClose}
              style={{
                paddingTop: theme.spacing.sm,
                marginLeft: theme.spacing.md,
              }}
              activeOpacity={0.7}>
              <Ionicons name="close" size={28} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          {/* Search Input */}
          {options.length > 5 && (
            <View style={{ marginTop: theme.spacing.md }}>
              <Input
                search
                variant="outline"
                size="md"
                placeholder="Search options..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                onClear={() => setSearchQuery('')}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          )}

          {/* Options List */}
          {filteredOptions.length > 0 ? (
            <ScrollView
              style={styles.optionsList}
              showsVerticalScrollIndicator={true}
              persistentScrollbar={true}
              keyboardShouldPersistTaps="handled">
              {filteredOptions.map((option, index) => {
                const isSelected = option.value === value;
                const isLast = index === filteredOptions.length - 1;
                return (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      styles.option,
                      {
                        paddingVertical: theme.spacing.md,
                        paddingHorizontal: theme.spacing.sm,
                        backgroundColor: isSelected ? theme.colors.primary + '15' : 'transparent',
                        borderBottomWidth: isLast ? 1 : 0,
                        borderBottomColor: theme.colors.border,
                        borderTopWidth: 1,
                        marginRight: theme.spacing.md,
                        borderTopColor: theme.colors.border,
                        borderRadius: theme.borderRadius.sm,
                      },
                    ]}
                    activeOpacity={0.6}
                    onPress={() => handleSelect(option.value)}>
                    <View style={styles.optionContent}>
                      <Text
                        style={[
                          styles.optionText,
                          {
                            color: isSelected ? theme.colors.primary : theme.colors.text,
                            fontSize: theme.typography.fontSizes.md,
                            fontWeight: isSelected
                              ? theme.typography.fontWeights.semibold
                              : theme.typography.fontWeights.normal,
                          },
                        ]}>
                        {option.label}
                      </Text>
                    </View>
                    {isSelected && (
                      <View
                        style={{
                          backgroundColor: theme.colors.primary,
                          borderRadius: 12,
                          padding: 2,
                        }}>
                        <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={48} color={theme.colors.textSecondary} />
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.fontSizes.md,
                  marginTop: theme.spacing.md,
                  textAlign: 'center',
                }}>
                No options found
              </Text>
              <Text
                style={{
                  color: theme.colors.placeholder,
                  fontSize: theme.typography.fontSizes.sm,
                  marginTop: theme.spacing.xs,
                  textAlign: 'center',
                }}>
                Try a different search term
              </Text>
            </View>
          )}
        </View>
      </BottomSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  label: {
    // Dynamic styles applied inline
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectButtonContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectText: {
    // Dynamic styles applied inline
  },
  errorText: {
    // Dynamic styles applied inline
  },
  disabled: {
    opacity: 0.6,
  },
  sheetContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  sheetTitle: {
    // Dynamic styles applied inline
  },
  optionsList: {
    flexGrow: 1,
    marginTop: 24,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionContent: {
    flex: 1,
    marginRight: 12,
  },
  optionText: {
    // Dynamic styles applied inline
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
});
