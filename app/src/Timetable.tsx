import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from './theme/colors';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Modal } from './components/ui/Modal';
import { Badge } from './components/ui/Badge';
import { AcademicDataState, AcademicService, TimetableSlot } from './services/academicService';

interface TimetableProps {
  data: AcademicDataState;
  onRefreshData: () => void;
}

export default function Timetable({ data, onRefreshData }: TimetableProps) {
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [modalVisible, setModalVisible] = useState(false);

  const [subjectName, setSubjectName] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [time, setTime] = useState('');
  const [room, setRoom] = useState('');

  const daysList = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const filteredSlots = data.timetable.filter((item) => item.day === selectedDay);

  const handleAddSlot = async () => {
    if (!subjectName || !time) return;

    const newSlot: TimetableSlot = {
      id: `tt-${Date.now()}`,
      day: selectedDay as any,
      time,
      subjectName,
      subjectCode: subjectCode || 'GEN',
      room: room || 'Main Hall',
    };

    const updatedData = {
      ...data,
      timetable: [...data.timetable, newSlot],
    };

    await AcademicService.saveAcademicData(updatedData);
    setSubjectName('');
    setSubjectCode('');
    setTime('');
    setRoom('');
    setModalVisible(false);
    onRefreshData();
  };

  const handleDeleteSlot = async (id: string) => {
    const updatedData = {
      ...data,
      timetable: data.timetable.filter((t) => t.id !== id),
    };
    await AcademicService.saveAcademicData(updatedData);
    onRefreshData();
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Weekly Class Schedule</Text>
          <Text style={styles.subtitle}>Organize weekly lecture times, lab sessions, and classroom halls.</Text>
        </View>

        <Button
          title="Add Class"
          onPress={() => setModalVisible(true)}
          icon={<Ionicons name="add" size={18} color={colors.textInverse} />}
        />
      </View>

      {/* DAY FILTER TABS */}
      <View style={styles.daysRow}>
        {daysList.map((day) => {
          const isActive = selectedDay === day;
          return (
            <Pressable
              key={day}
              style={[styles.dayChip, isActive && styles.dayChipActive]}
              onPress={() => setSelectedDay(day)}
            >
              <Text style={[styles.dayChipText, isActive && styles.dayChipTextActive]}>{day}</Text>
            </Pressable>
          );
        })}
      </View>

      {/* SLOTS LIST */}
      {filteredSlots.length === 0 ? (
        <Card style={styles.emptyCard}>
          <Ionicons name="calendar-outline" size={48} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>No Classes Scheduled</Text>
          <Text style={styles.emptySubtitle}>You have no lectures or lab sessions scheduled for {selectedDay}.</Text>
        </Card>
      ) : (
        <FlatList
          data={filteredSlots}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <Card style={styles.slotCard}>
              <View style={styles.slotLeft}>
                <View style={styles.timeBadge}>
                  <Ionicons name="time-outline" size={16} color={colors.accent} />
                  <Text style={styles.timeText}>{item.time}</Text>
                </View>
                <View style={{ gap: 2 }}>
                  <View style={styles.rowGap}>
                    <Text style={styles.codeBadge}>{item.subjectCode}</Text>
                    <Text style={styles.subjectName}>{item.subjectName}</Text>
                  </View>
                  <Text style={styles.roomText}>Location: {item.room}</Text>
                </View>
              </View>

              <Pressable style={styles.deleteBtn} onPress={() => handleDeleteSlot(item.id)}>
                <Ionicons name="trash-outline" size={18} color={colors.status.error} />
              </Pressable>
            </Card>
          )}
        />
      )}

      {/* ADD CLASS MODAL */}
      <Modal visible={modalVisible} title={`Add Class for ${selectedDay}`} onClose={() => setModalVisible(false)}>
        <Input label="Subject Name" value={subjectName} onChangeText={setSubjectName} placeholder="e.g. Operating Systems" />
        <Input label="Subject Code" value={subjectCode} onChangeText={setSubjectCode} placeholder="e.g. CS302" />
        <Input label="Time Slot" value={time} onChangeText={setTime} placeholder="e.g. 10:00 AM - 11:30 AM" />
        <Input label="Classroom / Hall" value={room} onChangeText={setRoom} placeholder="e.g. Hall 105" />

        <View style={styles.modalBtnRow}>
          <Button title="Cancel" variant="outline" onPress={() => setModalVisible(false)} style={{ flex: 1 }} />
          <Button title="Save Class" onPress={handleAddSlot} style={{ flex: 1 }} />
        </View>
      </Modal>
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

  daysRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  dayChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dayChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  dayChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  dayChipTextActive: {
    color: colors.textInverse,
  },

  slotCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  slotLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.accentLight,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
  },
  timeText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.accent,
  },
  rowGap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  codeBadge: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.textPrimary,
    backgroundColor: colors.surfaceSecondary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  subjectName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  roomText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  deleteBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: colors.surfaceSecondary,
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

  modalBtnRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
});
