import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from './theme/colors';
import { Card } from './components/ui/Card';
import { Badge } from './components/ui/Badge';
import { AcademicDataState } from './services/academicService';
import { NavTab } from './components/layout/ResponsiveLayout';

interface DashboardProps {
  data: AcademicDataState;
  onNavigateToTab: (tab: NavTab) => void;
}

export default function Dashboard({ data, onNavigateToTab }: DashboardProps) {
  const totalSubjects = data.subjects.length;
  const activeCourses = data.subjects.filter((s) => s.status === 'Active').length;
  const completedCourses = data.subjects.filter((s) => s.status === 'Completed').length;

  const avgProgress =
    totalSubjects > 0
      ? Math.round(data.subjects.reduce((acc, s) => acc + s.progress, 0) / totalSubjects)
      : 0;

  return (
    <View style={styles.container}>
      {/* GREETING HEADER */}
      <View style={styles.greetingHeader}>
        <Text style={styles.greetingTitle}>
          Good morning, {data.profile.name || 'Student'} 👋
        </Text>
        <Text style={styles.greetingSubtitle}>Here's your academic overview.</Text>
      </View>

      {/* SUMMARY STAT CARDS */}
      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <View style={[styles.iconBox, { backgroundColor: colors.accentLight }]}>
            <Ionicons name="book-outline" size={22} color={colors.accent} />
          </View>
          <Text style={styles.statLabel}>Total Subjects</Text>
          <Text style={styles.statValue}>{totalSubjects}</Text>
        </Card>

        <Card style={styles.statCard}>
          <View style={[styles.iconBox, { backgroundColor: colors.status.infoBg }]}>
            <Ionicons name="school-outline" size={22} color={colors.status.infoText} />
          </View>
          <Text style={styles.statLabel}>Active Courses</Text>
          <Text style={styles.statValue}>{activeCourses}</Text>
        </Card>

        <Card style={styles.statCard}>
          <View style={[styles.iconBox, { backgroundColor: colors.status.successBg }]}>
            <Ionicons name="checkmark-circle-outline" size={22} color={colors.status.successText} />
          </View>
          <Text style={styles.statLabel}>Completed</Text>
          <Text style={styles.statValue}>{completedCourses}</Text>
        </Card>

        <Card style={styles.statCard}>
          <View style={[styles.iconBox, { backgroundColor: colors.status.warningBg }]}>
            <Ionicons name="stats-chart-outline" size={22} color={colors.status.warningText} />
          </View>
          <Text style={styles.statLabel}>Overall Progress</Text>
          <Text style={styles.statValue}>{avgProgress}%</Text>
        </Card>
      </View>

      {/* QUICK MODULE ACCESS */}
      <Text style={styles.sectionTitle}>Academic Management Modules</Text>

      <View style={styles.moduleGrid}>
        <Pressable style={styles.moduleItem} onPress={() => onNavigateToTab('Subjects')}>
          <Card style={styles.moduleCard}>
            <View style={styles.moduleHeader}>
              <View style={[styles.moduleIcon, { backgroundColor: '#EFF6FF' }]}>
                <Ionicons name="book" size={24} color="#2563EB" />
              </View>
              <Ionicons name="arrow-forward" size={18} color={colors.textMuted} />
            </View>
            <Text style={styles.moduleTitle}>Subjects</Text>
            <Text style={styles.moduleDesc}>View and track syllabus progress across active subjects.</Text>
          </Card>
        </Pressable>

        <Pressable style={styles.moduleItem} onPress={() => onNavigateToTab('Courses')}>
          <Card style={styles.moduleCard}>
            <View style={styles.moduleHeader}>
              <View style={[styles.moduleIcon, { backgroundColor: '#F0FDF4' }]}>
                <Ionicons name="school" size={24} color="#16A34A" />
              </View>
              <Ionicons name="arrow-forward" size={18} color={colors.textMuted} />
            </View>
            <Text style={styles.moduleTitle}>Courses</Text>
            <Text style={styles.moduleDesc}>Browse catalog, course codes, schedules, and credits.</Text>
          </Card>
        </Pressable>

        <Pressable style={styles.moduleItem} onPress={() => onNavigateToTab('Records')}>
          <Card style={styles.moduleCard}>
            <View style={styles.moduleHeader}>
              <View style={[styles.moduleIcon, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="document-text" size={24} color="#D97706" />
              </View>
              <Ionicons name="arrow-forward" size={18} color={colors.textMuted} />
            </View>
            <Text style={styles.moduleTitle}>Academic Records</Text>
            <Text style={styles.moduleDesc}>Check internal marks, attendance %, evaluation, and GPA.</Text>
          </Card>
        </Pressable>

        <Pressable style={styles.moduleItem} onPress={() => onNavigateToTab('Timetable')}>
          <Card style={styles.moduleCard}>
            <View style={styles.moduleHeader}>
              <View style={[styles.moduleIcon, { backgroundColor: '#F3E8FF' }]}>
                <Ionicons name="time" size={24} color="#9333EA" />
              </View>
              <Ionicons name="arrow-forward" size={18} color={colors.textMuted} />
            </View>
            <Text style={styles.moduleTitle}>Class Timetable</Text>
            <Text style={styles.moduleDesc}>Weekly class schedules, lecture timings, and room numbers.</Text>
          </Card>
        </Pressable>
      </View>

      {/* RECENT RELEVANT PREVIEWS */}
      <View style={styles.previewGrid}>
        {/* RECENT NOTES PREVIEW */}
        <Card style={styles.previewCard}>
          <View style={styles.previewHeader}>
            <View style={styles.rowAlign}>
              <Ionicons name="create-outline" size={20} color={colors.accent} />
              <Text style={styles.previewTitle}>Academic Notes</Text>
            </View>
            <Pressable onPress={() => onNavigateToTab('Notes')}>
              <Text style={styles.linkText}>View All</Text>
            </Pressable>
          </View>

          {data.notes.slice(0, 2).map((note) => (
            <View key={note.id} style={styles.noteSnippet}>
              <View style={styles.rowAlign}>
                <Text style={styles.noteTitle}>{note.title}</Text>
                <Badge label={note.category} variant="info" />
              </View>
              <Text style={styles.noteText} numberOfLines={2}>
                {note.text}
              </Text>
            </View>
          ))}
        </Card>

        {/* TIMETABLE TODAY PREVIEW */}
        <Card style={styles.previewCard}>
          <View style={styles.previewHeader}>
            <View style={styles.rowAlign}>
              <Ionicons name="time-outline" size={20} color={colors.accent} />
              <Text style={styles.previewTitle}>Upcoming Lectures</Text>
            </View>
            <Pressable onPress={() => onNavigateToTab('Timetable')}>
              <Text style={styles.linkText}>View Schedule</Text>
            </Pressable>
          </View>

          {data.timetable.slice(0, 2).map((item) => (
            <View key={item.id} style={styles.ttSnippet}>
              <View style={{ flex: 1 }}>
                <Text style={styles.ttCode}>{item.subjectCode}</Text>
                <Text style={styles.ttTitle}>{item.subjectName}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.ttTime}>{item.time}</Text>
                <Text style={styles.ttRoom}>{item.room}</Text>
              </View>
            </View>
          ))}
        </Card>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
  },
  greetingHeader: {
    gap: 4,
  },
  greetingTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  greetingSubtitle: {
    fontSize: 15,
    color: colors.textSecondary,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: 150,
    gap: 6,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 4,
  },
  moduleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  moduleItem: {
    flex: 1,
    minWidth: 240,
  },
  moduleCard: {
    gap: 10,
    padding: 20,
  },
  moduleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  moduleIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moduleTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  moduleDesc: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },

  previewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  previewCard: {
    flex: 1,
    minWidth: 300,
    gap: 12,
  },
  previewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 8,
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  linkText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.accent,
  },
  noteSnippet: {
    backgroundColor: colors.surfaceSecondary,
    padding: 12,
    borderRadius: 10,
    gap: 4,
  },
  noteTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    flex: 1,
  },
  noteText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  ttSnippet: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    padding: 12,
    borderRadius: 10,
  },
  ttCode: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.accent,
  },
  ttTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  ttTime: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  ttRoom: {
    fontSize: 11,
    color: colors.textMuted,
  },
});
