import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Alert, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from './theme/colors';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Badge } from './components/ui/Badge';
import { DatePickerWeb } from './components/ui/DatePickerWeb';
import { AcademicDataState, AcademicService } from './services/academicService';

interface DailyScheduleProps {
  data: AcademicDataState;
  onRefreshData: () => void;
}

const toDisplayDate = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
};

const toISODate = (dateObj: Date) => {
  return dateObj.toISOString().split('T')[0];
};

export default function DailySchedule({ data, onRefreshData }: DailyScheduleProps) {
  const [selectedDate, setSelectedDate] = useState<string>(toISODate(new Date()));
  const [taskInput, setTaskInput] = useState<string>('');
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [lockedDates, setLockedDates] = useState<{ [date: string]: boolean }>({});

  const dayTasks: string[] = (data as any).dailyTasks?.[selectedDate] || [];

  const handleAddTask = async () => {
    if (!taskInput.trim()) return;

    if (lockedDates[selectedDate]) {
      if (Platform.OS === 'web') alert('This schedule date is locked for editing.');
      else Alert.alert('Date Locked', 'This schedule date is locked for editing.');
      return;
    }

    const currentTasks = (data as any).dailyTasks || {};
    const updatedDayTasks = [...(currentTasks[selectedDate] || []), taskInput.trim()];

    const updatedData = {
      ...data,
      dailyTasks: {
        ...currentTasks,
        [selectedDate]: updatedDayTasks,
      },
    };

    await AcademicService.saveAcademicData(updatedData as any);
    setTaskInput('');
    onRefreshData();
  };

  const handleToggleLock = () => {
    const isLocked = !!lockedDates[selectedDate];
    setLockedDates({
      ...lockedDates,
      [selectedDate]: !isLocked,
    });
  };

  const changeDay = (offset: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + offset);
    setSelectedDate(toISODate(d));
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Daily Academic Planner</Text>
          <Text style={styles.subtitle}>Track study goals, assignment milestones, and day locks.</Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable style={styles.actionBtn} onPress={handleToggleLock}>
            <Ionicons
              name={lockedDates[selectedDate] ? 'lock-closed' : 'lock-open'}
              size={18}
              color={lockedDates[selectedDate] ? colors.status.error : colors.status.success}
            />
            <Text style={styles.actionBtnText}>
              {lockedDates[selectedDate] ? 'Locked' : 'Unlocked'}
            </Text>
          </Pressable>

          <Pressable style={styles.actionBtn} onPress={() => setShowCalendar(true)}>
            <Ionicons name="calendar-outline" size={18} color={colors.accent} />
            <Text style={styles.actionBtnText}>Calendar</Text>
          </Pressable>
        </View>
      </View>

      {/* DATE NAVIGATION BAR */}
      <Card style={styles.dateCard}>
        <Pressable style={styles.navArrow} onPress={() => changeDay(-1)}>
          <Ionicons name="chevron-back" size={22} color={colors.textPrimary} />
        </Pressable>

        <View style={styles.dateDisplay}>
          <Ionicons name="today-outline" size={20} color={colors.accent} />
          <Text style={styles.dateText}>{toDisplayDate(selectedDate)}</Text>
          {lockedDates[selectedDate] && <Badge label="LOCKED" variant="error" />}
        </View>

        <Pressable style={styles.navArrow} onPress={() => changeDay(1)}>
          <Ionicons name="chevron-forward" size={22} color={colors.textPrimary} />
        </Pressable>
      </Card>

      {/* CROSS PLATFORM DATE PICKER */}
      <DatePickerWeb
        value={new Date(selectedDate)}
        visible={showCalendar}
        onChange={(d) => setSelectedDate(toISODate(d))}
        onClose={() => setShowCalendar(false)}
      />

      {/* TASK INPUT FORM */}
      {!lockedDates[selectedDate] && (
        <Card style={styles.inputCard}>
          <View style={styles.inputRow}>
            <Input
              placeholder="Add study task or deadline (e.g. Complete DSA Assignment 3)..."
              value={taskInput}
              onChangeText={setTaskInput}
              containerStyle={{ flex: 1, marginBottom: 0 }}
            />
            <Button title="Add Task" onPress={handleAddTask} />
          </View>
        </Card>
      )}

      {/* TASKS LIST */}
      {dayTasks.length === 0 ? (
        <Card style={styles.emptyCard}>
          <Ionicons name="checkmark-done-circle-outline" size={48} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>No Tasks for this Date</Text>
          <Text style={styles.emptySubtitle}>Plan your daily study goals by adding tasks above.</Text>
        </Card>
      ) : (
        <FlatList
          data={dayTasks}
          keyExtractor={(item, index) => `${selectedDate}-${index}`}
          scrollEnabled={false}
          renderItem={({ item, index }) => (
            <Card style={styles.taskCard}>
              <View style={styles.taskLeft}>
                <Ionicons name="ellipse-outline" size={18} color={colors.accent} />
                <Text style={styles.taskText}>{item}</Text>
              </View>
              <Text style={styles.taskNum}>Task #{index + 1}</Text>
            </Card>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },

  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  dateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  navArrow: {
    padding: 6,
    borderRadius: 6,
    backgroundColor: colors.surfaceSecondary,
  },
  dateDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  inputCard: {
    padding: 14,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },

  taskCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingVertical: 14,
  },
  taskLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  taskText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  taskNum: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
  },

  emptyCard: {
    alignItems: 'center',
    padding: 36,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
