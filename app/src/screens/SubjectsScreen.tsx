import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { Card } from '../components/ui/Card';
import { Badge, BadgeVariant } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { SearchBar } from '../components/ui/SearchBar';
import { AcademicDataState, AcademicService, Subject } from '../services/academicService';

interface SubjectsScreenProps {
  data: AcademicDataState;
  onRefreshData: () => void;
}

export const SubjectsScreen: React.FC<SubjectsScreenProps> = ({ data, onRefreshData }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSemester, setSelectedSemester] = useState<string>('All');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const [credits, setCredits] = useState('4');
  const [instructor, setInstructor] = useState('');
  const [progress, setProgress] = useState('50');
  const [status, setStatus] = useState<'Active' | 'Completed' | 'Upcoming'>('Active');

  const semestersList = ['All', 'Semester 4', 'Semester 5', 'Semester 6'];

  const filteredSubjects = data.subjects.filter((sub) => {
    const matchesSearch =
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.instructor.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSemester = selectedSemester === 'All' || sub.semester === selectedSemester;
    return matchesSearch && matchesSemester;
  });

  const openAddModal = () => {
    setEditingSubject(null);
    setName('');
    setCode('');
    setDepartment('CSE');
    setSemester('Semester 5');
    setCredits('4');
    setInstructor('');
    setProgress('0');
    setStatus('Active');
    setModalVisible(true);
  };

  const openEditModal = (sub: Subject) => {
    setEditingSubject(sub);
    setName(sub.name);
    setCode(sub.code);
    setDepartment(sub.department);
    setSemester(sub.semester);
    setCredits(sub.credits.toString());
    setInstructor(sub.instructor);
    setProgress(sub.progress.toString());
    setStatus(sub.status);
    setModalVisible(true);
  };

  const handleSaveSubject = async () => {
    if (!name || !code) return;

    const newSub: Subject = {
      id: editingSubject ? editingSubject.id : `sub-${Date.now()}`,
      name,
      code,
      department: department || 'General',
      semester: semester || 'Semester 5',
      credits: parseInt(credits) || 3,
      instructor: instructor || 'Faculty',
      progress: Math.min(100, Math.max(0, parseInt(progress) || 0)),
      status,
    };

    let updatedSubjects: Subject[];
    if (editingSubject) {
      updatedSubjects = data.subjects.map((s) => (s.id === editingSubject.id ? newSub : s));
    } else {
      updatedSubjects = [newSub, ...data.subjects];
    }

    const updatedData = { ...data, subjects: updatedSubjects };
    await AcademicService.saveAcademicData(updatedData);
    setModalVisible(false);
    onRefreshData();
  };

  const handleDeleteSubject = async (id: string) => {
    const updatedSubjects = data.subjects.filter((s) => s.id !== id);
    const updatedData = { ...data, subjects: updatedSubjects };
    await AcademicService.saveAcademicData(updatedData);
    onRefreshData();
  };

  const getStatusBadgeVariant = (st: string): BadgeVariant => {
    if (st === 'Completed') return 'success';
    if (st === 'Active') return 'info';
    return 'warning';
  };

  return (
    <View style={styles.container}>
      {/* SECTION HEADER */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Academic Subjects</Text>
          <Text style={styles.subtitle}>Manage your core curriculum and track completion progress.</Text>
        </View>

        <Button
          title="Add Subject"
          onPress={openAddModal}
          icon={<Ionicons name="add" size={18} color={colors.textInverse} />}
        />
      </View>

      {/* SEARCH AND SEMESTER FILTERS */}
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      <View style={styles.filterRow}>
        {semestersList.map((sem) => {
          const isActive = selectedSemester === sem;
          return (
            <Pressable
              key={sem}
              style={[styles.filterChip, isActive && styles.filterChipActive]}
              onPress={() => setSelectedSemester(sem)}
            >
              <Text style={[styles.filterChipText, isActive && styles.filterChipTextActive]}>
                {sem}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* SUBJECTS LIST */}
      {filteredSubjects.length === 0 ? (
        <Card style={styles.emptyCard}>
          <Ionicons name="book-outline" size={48} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>No Subjects Found</Text>
          <Text style={styles.emptySubtitle}>Try adjusting your search query or semester filter.</Text>
        </Card>
      ) : (
        <FlatList
          data={filteredSubjects}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <Card style={styles.subjectCard}>
              <View style={styles.cardHeader}>
                <View style={styles.titleCol}>
                  <View style={styles.codeRow}>
                    <Text style={styles.subjectCode}>{item.code}</Text>
                    <Badge label={item.status} variant={getStatusBadgeVariant(item.status)} />
                    <Badge label={`${item.credits} Credits`} variant="neutral" />
                  </View>
                  <Text style={styles.subjectTitle}>{item.name}</Text>
                </View>

                <View style={styles.actionRow}>
                  <Pressable style={styles.iconBtn} onPress={() => openEditModal(item)}>
                    <Ionicons name="pencil-outline" size={18} color={colors.accent} />
                  </Pressable>
                  <Pressable style={styles.iconBtn} onPress={() => handleDeleteSubject(item.id)}>
                    <Ionicons name="trash-outline" size={18} color={colors.status.error} />
                  </Pressable>
                </View>
              </View>

              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Ionicons name="business-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>{item.department}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>{item.semester}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="person-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>{item.instructor}</Text>
                </View>
              </View>

              {/* PROGRESS BAR */}
              <View style={styles.progressContainer}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressLabel}>Syllabus Completion</Text>
                  <Text style={styles.progressValue}>{item.progress}%</Text>
                </View>
                <View style={styles.progressBarTrack}>
                  <View
                    style={[
                      styles.progressBarFill,
                      {
                        width: `${item.progress}%`,
                        backgroundColor:
                          item.progress >= 80
                            ? colors.status.success
                            : item.progress >= 50
                            ? colors.accent
                            : colors.status.warning,
                      },
                    ]}
                  />
                </View>
              </View>
            </Card>
          )}
        />
      )}

      {/* ADD / EDIT MODAL */}
      <Modal
        visible={modalVisible}
        title={editingSubject ? 'Edit Subject' : 'Add New Subject'}
        onClose={() => setModalVisible(false)}
      >
        <Input label="Subject Title" value={name} onChangeText={setName} placeholder="e.g. Operating Systems" />
        <Input label="Subject Code" value={code} onChangeText={setCode} placeholder="e.g. CS302" />
        <Input label="Department" value={department} onChangeText={setDepartment} placeholder="e.g. Computer Science" />
        <Input label="Semester" value={semester} onChangeText={setSemester} placeholder="e.g. Semester 5" />
        <Input label="Credits" value={credits} onChangeText={setCredits} keyboardType="numeric" />
        <Input label="Instructor / Faculty" value={instructor} onChangeText={setInstructor} placeholder="e.g. Dr. Alan Turing" />
        <Input label="Progress (%)" value={progress} onChangeText={setProgress} keyboardType="numeric" />

        <View style={styles.modalBtnRow}>
          <Button title="Cancel" variant="outline" onPress={() => setModalVisible(false)} style={{ flex: 1 }} />
          <Button title="Save Subject" onPress={handleSaveSubject} style={{ flex: 1 }} />
        </View>
      </Modal>
    </View>
  );
};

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

  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 4,
    flexWrap: 'wrap',
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  filterChipTextActive: {
    color: colors.textInverse,
  },

  subjectCard: {
    marginBottom: 12,
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleCol: {
    flex: 1,
    marginRight: 12,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  subjectCode: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.accent,
    backgroundColor: colors.accentLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  subjectTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  actionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  iconBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: colors.surfaceSecondary,
  },

  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  progressContainer: {
    gap: 6,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  progressValue: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  progressBarTrack: {
    height: 8,
    backgroundColor: colors.surfaceSecondary,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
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
