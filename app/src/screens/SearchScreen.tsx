import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { SearchBar } from '../components/ui/SearchBar';
import { AcademicDataState } from '../services/academicService';

interface SearchScreenProps {
  data: AcademicDataState;
  onNavigateToTab: (tab: any) => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ data, onNavigateToTab }) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Subjects' | 'Courses' | 'Records'>('All');

  const categories = ['All', 'Subjects', 'Courses', 'Records'] as const;

  // Aggregate search items across entities
  const results: Array<{
    id: string;
    type: 'Subject' | 'Course' | 'Record';
    title: string;
    code: string;
    subtitle: string;
    meta: string;
    tab: 'Subjects' | 'Courses' | 'Records';
  }> = [];

  const q = query.trim().toLowerCase();

  if (q.length > 0) {
    if (activeCategory === 'All' || activeCategory === 'Subjects') {
      data.subjects.forEach((s) => {
        if (
          s.name.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          s.instructor.toLowerCase().includes(q) ||
          s.department.toLowerCase().includes(q)
        ) {
          results.push({
            id: s.id,
            type: 'Subject',
            title: s.name,
            code: s.code,
            subtitle: `Instructor: ${s.instructor} | Dept: ${s.department}`,
            meta: `${s.credits} Credits • ${s.semester} • ${s.progress}% Progress`,
            tab: 'Subjects',
          });
        }
      });
    }

    if (activeCategory === 'All' || activeCategory === 'Courses') {
      data.courses.forEach((c) => {
        if (
          c.title.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.instructor.toLowerCase().includes(q)
        ) {
          results.push({
            id: c.id,
            type: 'Course',
            title: c.title,
            code: c.code,
            subtitle: `Schedule: ${c.schedule} | Instructor: ${c.instructor}`,
            meta: `Status: ${c.status} • ${c.semester}`,
            tab: 'Courses',
          });
        }
      });
    }

    if (activeCategory === 'All' || activeCategory === 'Records') {
      data.records.forEach((r) => {
        if (
          r.subjectName.toLowerCase().includes(q) ||
          r.subjectCode.toLowerCase().includes(q) ||
          r.grade.toLowerCase().includes(q)
        ) {
          results.push({
            id: r.id,
            type: 'Record',
            title: r.subjectName,
            code: r.subjectCode,
            subtitle: `Internal Marks: ${r.internalMarks}/50 | Attendance: ${r.attendancePercent}%`,
            meta: `Grade: ${r.grade} • Assignment: ${r.assignmentStatus}`,
            tab: 'Records',
          });
        }
      });
    }
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View>
        <Text style={styles.title}>Global Academic Search</Text>
        <Text style={styles.subtitle}>Instantly search across subjects, courses, codes, faculty, and grades.</Text>
      </View>

      {/* SEARCH BAR */}
      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Type to search (e.g. CS204, Operating Systems, Dr. Turing)..."
      />

      {/* CATEGORY FILTERS */}
      <View style={styles.catRow}>
        {categories.map((cat) => (
          <Pressable
            key={cat}
            style={[styles.catChip, activeCategory === cat && styles.catChipActive]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={[styles.catChipText, activeCategory === cat && styles.catChipTextActive]}>
              {cat}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* SEARCH RESULTS OR EMPTY STATE */}
      {query.trim().length === 0 ? (
        <Card style={styles.emptyCard}>
          <Ionicons name="search-circle-outline" size={54} color={colors.accent} />
          <Text style={styles.emptyTitle}>Start Searching</Text>
          <Text style={styles.emptySubtitle}>
            Type any course code, subject name, or faculty name to get instant academic records.
          </Text>
        </Card>
      ) : results.length === 0 ? (
        <Card style={styles.emptyCard}>
          <Ionicons name="alert-circle-outline" size={48} color={colors.status.warning} />
          <Text style={styles.emptyTitle}>No Results Found</Text>
          <Text style={styles.emptySubtitle}>
            No academic items matched "{query}". Try checking for spelling or choosing another category.
          </Text>
        </Card>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => `${item.type}-${item.id}`}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <Card style={styles.resultCard}>
              <View style={styles.cardHeader}>
                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.codeRow}>
                    <Text style={styles.codeBadge}>{item.code}</Text>
                    <Badge label={item.type} variant={item.type === 'Subject' ? 'info' : 'primary'} />
                  </View>
                  <Text style={styles.resultTitle}>{item.title}</Text>
                  <Text style={styles.subtitleText}>{item.subtitle}</Text>
                  <Text style={styles.metaText}>{item.meta}</Text>
                </View>

                <Pressable
                  style={styles.viewBtn}
                  onPress={() => onNavigateToTab(item.tab)}
                >
                  <Text style={styles.viewBtnText}>View</Text>
                  <Ionicons name="chevron-forward" size={16} color={colors.accent} />
                </Pressable>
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

  catRow: {
    flexDirection: 'row',
    gap: 8,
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

  emptyCard: {
    alignItems: 'center',
    padding: 40,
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
    maxWidth: 380,
  },

  resultCard: {
    marginBottom: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  codeBadge: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.accent,
    backgroundColor: colors.accentLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 4,
  },
  subtitleText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
    marginTop: 2,
  },
  viewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.accentLight,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  viewBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.accent,
  },
});
