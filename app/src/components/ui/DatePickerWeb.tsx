import React from 'react';
import { Platform, View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

interface DatePickerProps {
  value: Date;
  onChange: (date: Date) => void;
  visible: boolean;
  onClose: () => void;
}

export const DatePickerWeb: React.FC<DatePickerProps> = ({
  value,
  onChange,
  visible,
  onClose,
}) => {
  if (!visible) return null;

  if (Platform.OS === 'web') {
    const isoString = value.toISOString().split('T')[0];
    return (
      <View style={styles.webContainer}>
        <Text style={styles.label}>Select Date:</Text>
        <input
          type="date"
          value={isoString}
          onChange={(e) => {
            if (e.target.value) {
              onChange(new Date(e.target.value));
            }
            onClose();
          }}
          style={{
            padding: '8px 12px',
            fontSize: '15px',
            borderRadius: '8px',
            border: `1px solid ${colors.border}`,
            fontFamily: 'inherit',
            outline: 'none',
          }}
        />
        <Pressable style={styles.closeBtn} onPress={onClose}>
          <Text style={styles.closeText}>Done</Text>
        </Pressable>
      </View>
    );
  }

  // Native Platform Fallback
  try {
    const DateTimePicker = require('@react-native-community/datetimepicker').default;
    return (
      <DateTimePicker
        value={value}
        mode="date"
        display="calendar"
        onChange={(event: any, date?: Date) => {
          onClose();
          if (date) onChange(date);
        }}
      />
    );
  } catch (e) {
    return null;
  }
};

const styles = StyleSheet.create({
  webContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    marginVertical: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  closeBtn: {
    backgroundColor: colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  closeText: {
    color: colors.textInverse,
    fontWeight: '600',
    fontSize: 13,
  },
});
