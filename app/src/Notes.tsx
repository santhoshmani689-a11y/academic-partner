import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from './theme/colors';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Modal } from './components/ui/Modal';
import { Badge } from './components/ui/Badge';
import { AcademicDataState, AcademicService, NoteItem } from './services/academicService';

interface NotesProps {
  data: AcademicDataState;
  onRefreshData: () => void;
}

export default function Notes({ data, onRefreshData }: NotesProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [category, setCategory] = useState<'Lecture' | 'Assignment' | 'Exam' | 'General'>('Lecture');
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const categories = ['All', 'Lecture', 'Assignment', 'Exam', 'General'];

  const filteredNotes = data.notes.filter(
    (n) => filterCategory === 'All' || n.category === filterCategory
  );

  const handleAddNote = async () => {
    if (!title.trim() || !text.trim()) return;

    const newNote: NoteItem = {
      id: `n-${Date.now()}`,
      title,
      text,
      category,
      date: new Date().toISOString().split('T')[0],
    };

    const updatedData = {
      ...data,
      notes: [newNote, ...data.notes],
    };

    await AcademicService.saveAcademicData(updatedData);
    setTitle('');
    setText('');
    setCategory('Lecture');
    setModalVisible(false);
    onRefreshData();
  };

  const handleDeleteNote = async (id: string) => {
    const updatedData = {
      ...data,
      notes: data.notes.filter((n) => n.id !== id),
    };
    await AcademicService.saveAcademicData(updatedData);
    onRefreshData();
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Academic Notebook</Text>
          <Text style={styles.subtitle}>Capture lecture notes, assignment deadlines, and exam topics.</Text>
        </View>

        <Button
          title="New Note"
          onPress={() => setModalVisible(true)}
          icon={<Ionicons name="add" size={18} color={colors.textInverse} />}
        />
      </View>

      {/* FILTER CHIPS */}
      <View style={styles.catRow}>
        {categories.map((cat) => {
          const isActive = filterCategory === cat;
          return (
            <Pressable
              key={cat}
              style={[styles.catChip, isActive && styles.catChipActive]}
              onPress={() => setFilterCategory(cat)}
            >
              <Text style={[styles.catChipText, isActive && styles.catChipTextActive]}>{cat}</Text>
            </Pressable>
          );
        })}
      </View>

      {/* NOTES LIST */}
      {filteredNotes.length === 0 ? (
        <Card style={styles.emptyCard}>
          <Ionicons name="create-outline" size={48} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>No Notes Recorded</Text>
          <Text style={styles.emptySubtitle}>Click "New Note" to record key study points and reminders.</Text>
        </Card>
      ) : (
        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <Card style={styles.noteCard}>
              <View style={styles.cardTop}>
                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.rowAlign}>
                    <Badge label={item.category} variant="info" />
                    <Text style={styles.dateText}>{item.date}</Text>
                  </View>
                  <Text style={styles.noteTitle}>{item.title}</Text>
                </View>

                <Pressable style={styles.deleteBtn} onPress={() => handleDeleteNote(item.id)}>
                  <Ionicons name="trash-outline" size={18} color={colors.status.error} />
                </Pressable>
              </View>

              <Text style={styles.noteBody}>{item.text}</Text>
            </Card>
          )}
        />
      )}

      {/* ADD NOTE MODAL */}
      <Modal visible={modalVisible} title="Create Academic Note" onClose={() => setModalVisible(false)}>
        <Input label="Title" value={title} onChangeText={setTitle} placeholder="e.g. BST Tree Balancing Rules" />
        <Input
          label="Note Content"
          value={text}
          onChangeText={setText}
          placeholder="Write your study summary..."
          multiline
          numberOfLines={4}
          style={{ minHeight: 90 }}
        />

        <Text style={styles.label}>Category:</Text>
        <View style={styles.catOptionRow}>
          {(['Lecture', 'Assignment', 'Exam', 'General'] as const).map((c) => (
            <Pressable
              key={c}
              style={[styles.catOptionChip, category === c && styles.catOptionChipActive]}
              onPress={() => setCategory(c)}
            >
              <Text style={[styles.catOptionText, category === c && styles.catOptionTextActive]}>{c}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.modalBtnRow}>
          <Button title="Cancel" variant="outline" onPress={() => setModalVisible(false)} style={{ flex: 1 }} />
          <Button title="Save Note" onPress={handleAddNote} style={{ flex: 1 }} />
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

  catRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  catChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  catChipTextActive: {
    color: colors.textInverse,
  },

  noteCard: {
    marginBottom: 10,
    gap: 10,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dateText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 2,
  },
  noteBody: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 8,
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

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: 4,
    marginBottom: 8,
  },
  catOptionRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  catOptionChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catOptionChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  catOptionText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  catOptionTextActive: {
    color: colors.textInverse,
  },

  modalBtnRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
});
