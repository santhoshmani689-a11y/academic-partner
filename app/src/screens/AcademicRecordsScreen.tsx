import React from 'react';
import { View, Text, StyleSheet, FlatList, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { AcademicDataState } from '../services/academicService';

interface AcademicRecordsScreenProps {
  data: AcademicDataState;
}

export const AcademicRecordsScreen: React.FC<AcademicRecordsScreenProps> = ({ data }) => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  // Calculate stats dynamically
  const totalRecords = data.records.length;
  const avgAttendance =
    totalRecords > 0
      ? Math.round(data.records.reduce((acc, r) => acc + r.attendancePercent, 0) / totalRecords)
      : 0;

  const totalCredits = data.records.reduce((acc, r) => acc + r.credits, 0);

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Academic Records & Gradebook</Text>
        <Text style={styles.subtitle}>View official internal marks, assignment evaluation, attendance %, and grades.</Text>
      </View>

      {/* SUMMARY METRICS */}
      <View style={styles.metricsGrid}>
        <Card style={styles.metricCard}>
          <View style={styles.metricIconBg}>
            <Ionicons name="trophy-outline" size={22} color={colors.accent} />
          </View>
          <Text style={styles.metricLabel}>Cumulative GPA</Text>
          <Text style={styles.metricValue}>{data.profile.gpa.toFixed(2)} / 4.0</Text>
        </Card>

        <Card style={styles.metricCard}>
          <View style={styles.metricIconBg}>
            <Ionicons name="checkmark-circle-outline" size={22} color={colors.status.success} />
          </View>
          <Text style={styles.metricLabel}>Avg. Attendance</Text>
          <Text style={styles.metricValue}>{avgAttendance}%</Text>
        </Card>

        <Card style={styles.metricCard}>
          <View style={styles.metricIconBg}>
            <Ionicons name="ribbon-outline" size={22} color={colors.status.warning} />
          </View>
          <Text style={styles.metricLabel}>Total Credits Earned</Text>
          <Text style={styles.metricValue}>{totalCredits} Credits</Text>
        </Card>
      </View>

      {/* RECORDS LIST OR TABLE */}
      {isDesktop ? (
        <Card style={styles.tableCard}>
          {/* TABLE HEADER */}
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 2 }]}>Subject Code & Name</Text>
            <Text style={[styles.th, { flex: 1 }]}>Semester</Text>
            <Text style={[styles.th, { flex: 1 }]}>Internal Marks</Text>
            <Text style={[styles.th, { flex: 1 }]}>Assignment Status</Text>
            <Text style={[styles.th, { flex: 1 }]}>Attendance</Text>
            <Text style={[styles.th, { flex: 0.8 }]}>Grade</Text>
          </View>

          {/* TABLE ROWS */}
          {data.records.map((rec, index) => (
            <View
              key={rec.id}
              style={[
                styles.tableRow,
                index === data.records.length - 1 && styles.tableRowLast,
              ]}
            >
              <View style={[{ flex: 2 }, styles.colSubject]}>
                <Text style={styles.subjectCode}>{rec.subjectCode}</Text>
                <Text style={styles.subjectName}>{rec.subjectName}</Text>
              </View>
              <Text style={[{ flex: 1 }, styles.td]}>{rec.semester}</Text>
              <Text style={[{ flex: 1 }, styles.tdBold]}>{rec.internalMarks} / 50</Text>
              <View style={{ flex: 1 }}>
                <Badge
                  label={rec.assignmentStatus}
                  variant={rec.assignmentStatus === 'Graded' ? 'success' : 'warning'}
                />
              </View>
              <Text style={[{ flex: 1 }, styles.td]}>{rec.attendancePercent}%</Text>
              <View style={{ flex: 0.8 }}>
                <Badge label={rec.grade} variant="primary" />
              </View>
            </View>
          ))}
        </Card>
      ) : (
        <FlatList
          data={data.records}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <Card style={styles.recordCard}>
              <View style={styles.cardTop}>
                <View>
                  <Text style={styles.cardCode}>{item.subjectCode}</Text>
                  <Text style={styles.cardTitle}>{item.subjectName}</Text>
                </View>
                <Badge label={item.grade} variant="primary" />
              </View>

              <View style={styles.statsRow}>
                <View style={styles.statBox}>
                  <Text style={styles.statBoxLabel}>Marks</Text>
                  <Text style={styles.statBoxValue}>{item.internalMarks}/50</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statBoxLabel}>Attendance</Text>
                  <Text style={styles.statBoxValue}>{item.attendancePercent}%</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statBoxLabel}>Assignment</Text>
                  <Badge
                    label={item.assignmentStatus}
                    variant={item.assignmentStatus === 'Graded' ? 'success' : 'warning'}
                  />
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
  header: {
    gap: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  metricsGrid: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
  },
  metricCard: {
    flex: 1,
    minWidth: 160,
    gap: 6,
  },
  metricIconBg: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: colors.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '600',
  },
  metricValue: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
  },

  tableCard: {
    padding: 0,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceSecondary,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  th: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tableRowLast: {
    borderBottomWidth: 0,
  },
  colSubject: {
    gap: 2,
  },
  subjectCode: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.accent,
  },
  subjectName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  td: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  tdBold: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  recordCard: {
    marginBottom: 10,
    gap: 12,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardCode: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.accent,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceSecondary,
    borderRadius: 8,
    padding: 10,
  },
  statBox: {
    alignItems: 'center',
    gap: 2,
  },
  statBoxLabel: {
    fontSize: 11,
    color: colors.textMuted,
  },
  statBoxValue: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
