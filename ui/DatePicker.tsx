import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './Theme/useTheme';
import { BottomSheet } from './BottomSheet';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export type DatePickerProps = {
  value?: Date;
  onValueChange: (date: Date | undefined) => void;
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  format?: 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD';
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const DatePicker = ({
  value,
  onValueChange,
  label,
  placeholder = 'Select date',
  error,
  disabled = false,
  minDate,
  maxDate,
  format = 'DD/MM/YYYY',
}: DatePickerProps) => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(value || new Date());
  const [view, setView] = useState<'month' | 'day'>('month'); // month: ay seçimi, day: gün seçimi
  const [selectedYear, setSelectedYear] = useState((value || new Date()).getFullYear());
  const yearFlatListRef = useRef<FlatList>(null);
  const ITEM_WIDTH = 100;
  const VISIBLE_COUNT = 3; // Show exactly 3 years: prev, selected, next

  // Debug: log selected year whenever it changes
  useEffect(() => {
    try {
      console.log('[DatePicker] selectedYear:', selectedYear);
    } catch {}
  }, [selectedYear]);

  // Smoothly center a target year in the list
  const scrollToYear = (year: number, animated: boolean = true) => {
    const index = years.indexOf(year);
    if (index >= 0) {
      yearFlatListRef.current?.scrollToIndex({ index, animated, viewPosition: 0.5 });
    }
  };

  const handlePrevYearPress = () => {
    const next = Math.max(years[0], selectedYear - 1);
    setSelectedYear(next);
    scrollToYear(next);
  };

  const handleNextYearPress = () => {
    const next = Math.min(years[years.length - 1], selectedYear + 1);
    setSelectedYear(next);
    scrollToYear(next);
  };

  // Generate years list (from current year - 100 to current year + 10)
  const currentYear = new Date().getFullYear();
  const years = useMemo(() => {
    const yearsList = [];
    for (let year = currentYear - 100; year <= currentYear + 10; year++) {
      yearsList.push(year);
    }
    return yearsList;
  }, [currentYear]);

  const formatDate = (date: Date | undefined): string => {
    if (!date) return '';
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();

    switch (format) {
      case 'MM/DD/YYYY':
        return `${month}/${day}/${year}`;
      case 'YYYY-MM-DD':
        return `${year}-${month}-${day}`;
      default:
        return `${day}/${month}/${year}`;
    }
  };

  const getDaysInMonth = (date: Date): Date[] => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: Date[] = [];

    // Add empty days for previous month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(new Date(0));
    }

    // Add days of current month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const days = useMemo(() => getDaysInMonth(currentMonth), [currentMonth]);

  const isSameDay = (date1: Date | undefined, date2: Date): boolean => {
    if (!date1) return false;
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  const isToday = (date: Date): boolean => {
    return isSameDay(new Date(), date);
  };

  const isDisabledDate = (date: Date): boolean => {
    if (date.getTime() === 0) return true;
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  const handleSelectDate = (date: Date) => {
    if (isDisabledDate(date)) return;
    onValueChange(date);
    setIsOpen(false);
    setView('month');
  };

  const handlePreviousYear = () => {
    setSelectedYear(selectedYear - 1);
  };

  const handleNextYear = () => {
    setSelectedYear(selectedYear + 1);
  };

  const handleMonthSelect = (monthIndex: number) => {
    setCurrentMonth(new Date(selectedYear, monthIndex, 1));
    setView('day');
  };

  const handlePreviousMonth = () => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    setCurrentMonth(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    setCurrentMonth(newDate);
  };

  const handleToday = () => {
    const today = new Date();
    setCurrentMonth(today);
    setSelectedYear(today.getFullYear());
    onValueChange(today);
    setIsOpen(false);
    setView('month');
  };

  const handleClear = () => {
    onValueChange(undefined);
    setIsOpen(false);
    setView('month');
  };

  const handleBackToMonthView = () => {
    setView('month');
    setSelectedYear(currentMonth.getFullYear());
  };

  // Scroll to selected year when opening
  useEffect(() => {
    if (isOpen && view === 'month' && yearFlatListRef.current) {
      const index = years.indexOf(selectedYear);
      if (index !== -1) {
        setTimeout(() => {
          yearFlatListRef.current?.scrollToIndex({
            index,
            animated: false,
            viewPosition: 0.5,
          });
        }, 50);
      }
    }
  }, [isOpen, view]);

  const handleYearScroll = (event: any) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    // With paddingHorizontal = ITEM_WIDTH and viewport = 3 * ITEM_WIDTH,
    // the centered index simplifies to round(scrollX / ITEM_WIDTH)
    let index = Math.round(scrollX / ITEM_WIDTH);
    if (index < 0) index = 0;
    if (index > years.length - 1) index = years.length - 1;
    const year = years[index];
    if (year && year !== selectedYear) {
      setSelectedYear(year);
    }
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
              marginBottom: theme.spacing.xs,
              fontWeight: theme.typography.fontWeights.medium,
            },
          ]}>
          {label}
        </Text>
      )}

      <TouchableOpacity
        style={[
          styles.inputButton,
          {
            height: 48,
            paddingHorizontal: theme.spacing.md,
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
        ]}
        onPress={() => {
          if (!disabled) {
            setView('month');
            setSelectedYear((value || new Date()).getFullYear());
            setIsOpen(true);
          }
        }}
        disabled={disabled}
        activeOpacity={0.7}>
        <Ionicons name="calendar-outline" size={20} color={theme.colors.textSecondary} />
        <Text
          style={[
            styles.inputText,
            {
              fontSize: theme.typography.fontSizes.md,
              color: value ? theme.colors.text : theme.colors.placeholder,
              marginLeft: theme.spacing.sm,
            },
          ]}>
          {value ? formatDate(value) : placeholder}
        </Text>
        {value && !disabled && (
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onValueChange(undefined);
            }}
            style={{ padding: theme.spacing.xs }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="close-circle" size={18} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        )}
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

      {/* Calendar BottomSheet */}
      <BottomSheet
        visible={isOpen}
        onClose={() => {
          setIsOpen(false);
          setView('month');
        }}
        closeOnSwipeDown={false}
        height={500}>
        <View style={styles.calendarContainer}>
          {/* Header */}
          <View style={styles.header}>
            {view === 'month' ? (
              <View
                style={{
                  width: ITEM_WIDTH * 3,
                  alignSelf: 'center',
                  height: 96,
                  justifyContent: 'center',
                  position: 'relative',
                  paddingVertical: 8,
                }}>
                {/* Center pill highlight */}
                <View
                  pointerEvents="none"
                  style={{
                    position: 'absolute',
                    top: 8,
                    bottom: 8,
                    left: ITEM_WIDTH + 6,
                    right: ITEM_WIDTH + 6,
                    backgroundColor: theme.colors.primary + '12',
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: theme.colors.primary + '33',
                  }}
                />

                {/* Left arrow */}

                <FlatList
                  ref={yearFlatListRef}
                  data={years}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  snapToInterval={ITEM_WIDTH}
                  decelerationRate="fast"
                  contentContainerStyle={{ paddingHorizontal: ITEM_WIDTH }}
                  onMomentumScrollEnd={handleYearScroll}
                  onScrollEndDrag={handleYearScroll}
                  onScrollToIndexFailed={() => {}}
                  getItemLayout={(data, index) => ({
                    length: ITEM_WIDTH,
                    offset: ITEM_WIDTH * index,
                    index,
                  })}
                  keyExtractor={(item) => item.toString()}
                  renderItem={({ item: year }) => {
                    const isSelected = year === selectedYear;
                    const indexOfYear = years.indexOf(year);
                    const indexOfSelected = years.indexOf(selectedYear);
                    const distance = Math.abs(indexOfYear - indexOfSelected);
                    const opacity = Math.max(0.35, 1 - distance * 0.3);
                    const scale = isSelected ? 1 : Math.max(0.85, 1 - distance * 0.1);

                    return (
                      <TouchableOpacity
                        style={[
                          styles.yearItem,
                          {
                            width: ITEM_WIDTH,
                            transform: [{ scale }],
                            opacity,
                          },
                        ]}>
                        <Text
                          style={{
                            fontSize: isSelected ? 22 : theme.typography.fontSizes.lg,
                            fontWeight: isSelected
                              ? theme.typography.fontWeights.bold
                              : theme.typography.fontWeights.normal,
                            color: theme.colors.text,
                            opacity,
                          }}>
                          {year}
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                />

                {/* Center mask and side fades removed; use scale/opacity only */}
              </View>
            ) : (
              <>
                <TouchableOpacity onPress={handleBackToMonthView} style={styles.headerButton}>
                  <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <TouchableOpacity onPress={handlePreviousMonth} style={styles.headerButton}>
                    <Ionicons name="chevron-back" size={20} color={theme.colors.text} />
                  </TouchableOpacity>
                  <Text
                    style={{
                      fontSize: theme.typography.fontSizes.lg,
                      fontWeight: theme.typography.fontWeights.bold,
                      color: theme.colors.text,
                    }}>
                    {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                  </Text>
                  <TouchableOpacity onPress={handleNextMonth} style={styles.headerButton}>
                    <Ionicons name="chevron-forward" size={20} color={theme.colors.text} />
                  </TouchableOpacity>
                </View>
                <View style={{ width: 40 }} />
              </>
            )}
          </View>

          {/* Month Grid - Ay seçimi için */}
          {view === 'month' && (
            <View style={styles.monthGrid}>
              {MONTHS.map((month, index) => {
                const today = new Date();
                const isCurrentMonth =
                  index === today.getMonth() && selectedYear === today.getFullYear();
                return (
                  <TouchableOpacity
                    key={month}
                    style={[
                      styles.monthCell,
                      {
                        backgroundColor: isCurrentMonth
                          ? theme.colors.primary + '20'
                          : theme.colors.surface,
                        borderRadius: theme.borderRadius.md,
                        paddingVertical: theme.spacing.lg,
                        borderWidth: isCurrentMonth ? 2 : 1,
                        borderColor: isCurrentMonth ? theme.colors.primary : theme.colors.border,
                      },
                    ]}
                    onPress={() => handleMonthSelect(index)}
                    activeOpacity={0.7}>
                    <Text
                      style={{
                        fontSize: theme.typography.fontSizes.md,
                        fontWeight: isCurrentMonth
                          ? theme.typography.fontWeights.bold
                          : theme.typography.fontWeights.medium,
                        color: isCurrentMonth ? theme.colors.primary : theme.colors.text,
                        textAlign: 'center',
                      }}>
                      {month.slice(0, 3)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          {/* Day Names - Gün seçimi için */}
          {view === 'day' && (
            <View style={styles.dayNamesContainer}>
              {DAYS.map((day) => (
                <View key={day} style={styles.dayName}>
                  <Text
                    style={{
                      fontSize: theme.typography.fontSizes.sm,
                      fontWeight: theme.typography.fontWeights.semibold,
                      color: theme.colors.textSecondary,
                    }}>
                    {day}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Calendar Grid - Gün seçimi için */}
          {view === 'day' && (
            <View style={styles.calendarGrid}>
              {days.map((day, index) => {
                const isEmpty = day.getTime() === 0;
                const isSelected = isSameDay(value, day);
                const isTodayDate = isToday(day);
                const isDisabled = isDisabledDate(day);

                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dayCell,
                      isSelected && {
                        backgroundColor: theme.colors.primary,
                      },
                      isTodayDate &&
                        !isSelected && {
                          borderWidth: 2,
                          borderColor: theme.colors.primary,
                        },
                    ]}
                    onPress={() => handleSelectDate(day)}
                    disabled={isEmpty || isDisabled}
                    activeOpacity={0.7}>
                    {!isEmpty && (
                      <Text
                        style={{
                          fontSize: theme.typography.fontSizes.md,
                          color: isSelected
                            ? '#FFFFFF'
                            : isDisabled
                              ? theme.colors.textDisabled
                              : isTodayDate
                                ? theme.colors.primary
                                : theme.colors.text,
                          fontWeight: isSelected
                            ? theme.typography.fontWeights.bold
                            : theme.typography.fontWeights.normal,
                        }}>
                        {day.getDate()}
                      </Text>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          {/* Action Buttons - Gün seçimi için */}
          {view === 'day' && (
            <View style={styles.actions}>
              <TouchableOpacity
                style={[
                  styles.actionButton,
                  {
                    backgroundColor: theme.colors.surface,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                    borderRadius: theme.borderRadius.md,
                    paddingVertical: theme.spacing.sm,
                    paddingHorizontal: theme.spacing.md,
                  },
                ]}
                onPress={handleToday}
                activeOpacity={0.7}>
                <Text
                  style={{
                    color: theme.colors.text,
                    fontSize: theme.typography.fontSizes.md,
                    fontWeight: theme.typography.fontWeights.medium,
                  }}>
                  Today
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.actionButton,
                  {
                    backgroundColor: theme.colors.surface,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                    borderRadius: theme.borderRadius.md,
                    paddingVertical: theme.spacing.sm,
                    paddingHorizontal: theme.spacing.md,
                  },
                ]}
                onPress={handleClear}
                activeOpacity={0.7}>
                <Text
                  style={{
                    color: theme.colors.text,
                    fontSize: theme.typography.fontSizes.md,
                    fontWeight: theme.typography.fontWeights.medium,
                  }}>
                  Clear
                </Text>
              </TouchableOpacity>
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
  inputButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputText: {
    flex: 1,
  },
  errorText: {
    // Dynamic styles applied inline
  },
  calendarContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  headerButton: {
    padding: 8,
  },
  yearItem: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  monthCell: {
    width: '30%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayNamesContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  dayName: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%', // 100% / 7 days
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
  },
});
