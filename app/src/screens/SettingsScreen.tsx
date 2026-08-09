import React from 'react';
import { View, Text, StyleSheet, Alert, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { auth } from '../../../firebaseLogin';
import { signOut } from 'firebase/auth';
import { AcademicDataState, AcademicService } from '../services/academicService';

interface SettingsScreenProps {
  data: AcademicDataState;
  onRefreshData: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ data, onRefreshData }) => {
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  const handleResetData = async () => {
    const confirm = () => {
      AsyncStorageReset();
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Are you sure you want to reset all local academic records to factory defaults?')) {
        confirm();
      }
    } else {
      Alert.alert(
        'Reset Data',
        'Are you sure you want to reset all academic records to defaults?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Reset', style: 'destructive', onPress: confirm },
        ]
      );
    }
  };

  const AsyncStorageReset = async () => {
    // Clear and reload default initial data
    await AcademicService.saveAcademicData({
      profile: {
        name: 'Alex Johnson',
        studentId: 'CS2026-8942',
        email: user?.email || 'alex.johnson@university.edu',
        department: 'Computer Science & Engineering',
        year: '3rd Year',
        semester: 'Semester 5',
        gpa: 3.84,
      },
      subjects: [
        {
          id: 'sub-1',
          name: 'Data Structures & Algorithms',
          code: 'CS204',
          department: 'CSE',
          semester: 'Semester 5',
          credits: 4,
          instructor: 'Dr. Sarah Jenkins',
          progress: 78,
          status: 'Active',
        },
        {
          id: 'sub-2',
          name: 'Database Management Systems',
          code: 'CS301',
          department: 'CSE',
          semester: 'Semester 5',
          credits: 4,
          instructor: 'Prof. Robert Chen',
          progress: 85,
          status: 'Active',
        },
        {
          id: 'sub-3',
          name: 'Operating Systems',
          code: 'CS302',
          department: 'CSE',
          semester: 'Semester 5',
          credits: 3,
          instructor: 'Dr. Alan Turing',
          progress: 64,
          status: 'Active',
        },
      ],
      courses: [],
      records: [],
      timetable: [],
      notes: [],
    });
    onRefreshData();
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Application Settings</Text>
        <Text style={styles.subtitle}>Manage account preferences, database sync, and security.</Text>
      </View>

      {/* ACCOUNT CARD */}
      <Card style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="person-circle-outline" size={24} color={colors.accent} />
          <Text style={styles.cardTitle}>Account Credentials</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Authenticated User:</Text>
          <Text style={styles.val}>{user ? user.email : 'Guest Session'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Authentication Provider:</Text>
          <Badge label={user ? 'Firebase Auth' : 'Local Storage'} variant="info" />
        </View>
      </Card>

      {/* SYNC CARD */}
      <Card style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="cloud-done-outline" size={24} color={colors.status.success} />
          <Text style={styles.cardTitle}>Database Synchronization</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Firestore Cloud Sync:</Text>
          <Badge label="Active & Online" variant="success" />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Offline Persistence:</Text>
          <Badge label="Enabled" variant="success" />
        </View>
      </Card>

      {/* ACTIONS CARD */}
      <Card style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="shield-checkmark-outline" size={24} color={colors.status.warning} />
          <Text style={styles.cardTitle}>System Actions</Text>
        </View>

        <View style={styles.btnStack}>
          <Button
            title="Reset Academic Records to Defaults"
            variant="outline"
            onPress={handleResetData}
            icon={<Ionicons name="refresh-outline" size={18} color={colors.textPrimary} />}
          />

          <Button
            title="Log Out of Session"
            variant="danger"
            onPress={handleLogout}
            icon={<Ionicons name="log-out-outline" size={18} color={colors.textInverse} />}
          />
        </View>
      </Card>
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

  card: {
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  val: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  btnStack: {
    gap: 10,
    marginTop: 6,
  },
});
