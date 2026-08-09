import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SearchBar } from '../components/ui/SearchBar';
import { AcademicDataState, AcademicService, Course } from '../services/academicService';

interface CoursesScreenProps {
  data: AcademicDataState;
  onRefreshData: () => void;
}

export const CoursesScreen: React.FC<CoursesScreenProps> = ({ data, onRefreshData }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedSemester, setSelectedSemester] = useState<string>('All');

  const statusFilters = ['All', 'Enrolled', 'Available', 'Completed'];
  const semesterFilters = ['All', 'Semester 5', 'Semester 6'];

  const filteredCourses = data.courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = selectedStatus === 'All' || course.status === selectedStatus;
    const matchesSemester = selectedSemester === 'All' || course.semester === selectedSemester;

    return matchesSearch && matchesStatus && matchesSemester;
  });

  const toggleEnrollment = async (courseId: string) => {
    const updatedCourses = data.courses.map((c) => {
      if (c.id === courseId) {
        const newStatus: Course['status'] = c.status === 'Enrolled' ? 'Available' : 'Enrolled';
        return { ...c, status: newStatus };
      }
      return c;
    });

    const updatedData = { ...data, courses: updatedCourses };
    await AcademicService.saveAcademicData(updatedData);
    onRefreshData();
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View>
        <Text style={styles.title}>Course Catalog</Text>
        <Text style={styles.subtitle}>Explore enrolled academic modules and available elective courses.</Text>
      </View>

      {/* SEARCH */}
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search courses, code, faculty..." />

      {/* FILTERS */}
      <View style={styles.filterSection}>
        <View style={styles.filterGroup}>
          <Text style={styles.filterLabel}>Status:</Text>
          {statusFilters.map((st) => (
            <Pressable
              key={st}
              style={[styles.filterChip, selectedStatus === st && styles.filterChipActive]}
              onPress={() => setSelectedStatus(st)}
            >
              <Text style={[styles.filterChipText, selectedStatus === st && styles.filterChipTextActive]}>
                {st}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.filterGroup}>
          <Text style={styles.filterLabel}>Semester:</Text>
          {semesterFilters.map((sem) => (
            <Pressable
              key={sem}
              style={[styles.filterChip, selectedSemester === sem && styles.filterChipActive]}
              onPress={() => setSelectedSemester(sem)}
            >
              <Text style={[styles.filterChipText, selectedSemester === sem && styles.filterChipTextActive]}>
                {sem}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* COURSES LIST */}
      {filteredCourses.length === 0 ? (
        <Card style={styles.emptyCard}>
          <Ionicons name="school-outline" size={48} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>No Courses Found</Text>
          <Text style={styles.emptySubtitle}>Try resetting your search filters or course status.</Text>
        </Card>
      ) : (
        <FlatList
          data={filteredCourses}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <Card style={styles.courseCard}>
              <View style={styles.cardHeader}>
                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.tagRow}>
                    <Text style={styles.codeTag}>{item.code}</Text>
                    <Badge
                      label={item.status}
                      variant={
                        item.status === 'Enrolled'
                          ? 'info'
                          : item.status === 'Completed'
                          ? 'success'
                          : 'neutral'
                      }
                    />
                    <Badge label={`${item.credits} Credits`} variant="neutral" />
                  </View>
                  <Text style={styles.courseTitle}>{item.title}</Text>
                </View>

                <Button
                  title={item.status === 'Enrolled' ? 'Enrolled' : 'Enroll Now'}
                  variant={item.status === 'Enrolled' ? 'secondary' : 'primary'}
                  onPress={() => toggleEnrollment(item.id)}
                  style={{ alignSelf: 'flex-start' }}
                />
              </View>

              <View style={styles.detailsGrid}>
                <View style={styles.detailItem}>
                  <Ionicons name="person-outline" size={16} color={colors.accent} />
                  <Text style={styles.detailText}>{item.instructor}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="time-outline" size={16} color={colors.accent} />
                  <Text style={styles.detailText}>{item.schedule}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="calendar-outline" size={16} color={colors.accent} />
                  <Text style={styles.detailText}>{item.semester}</Text>
                </View>
              </View>
            </Card>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 16,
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

  filterSection: {
    gap: 10,
  },
  filterGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginRight: 4,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  filterChipTextActive: {
    color: colors.textInverse,
  },

  courseCard: {
    marginBottom: 12,
    gap: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  codeTag: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.accent,
    backgroundColor: colors.accentLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 4,
  },

  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 13,
    color: colors.textSecondary,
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
