import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { AcademicDataState, AcademicService } from '../services/academicService';

interface ProfileScreenProps {
  data: AcademicDataState;
  onRefreshData: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ data, onRefreshData }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const [name, setName] = useState(data.profile.name);
  const [studentId, setStudentId] = useState(data.profile.studentId);
  const [department, setDepartment] = useState(data.profile.department);
  const [year, setYear] = useState(data.profile.year);
  const [semester, setSemester] = useState(data.profile.semester);

  const handleSaveProfile = async () => {
    const updatedData = {
      ...data,
      profile: {
        ...data.profile,
        name,
        studentId,
        department,
        year,
        semester,
      },
    };

    await AcademicService.saveAcademicData(updatedData);
    setModalVisible(false);
    onRefreshData();
  };

  return (
    <View style={styles.container}>
      {/* PROFILE HERO CARD */}
      <Card style={styles.heroCard}>
        <View style={styles.heroRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {data.profile.name ? data.profile.name.substring(0, 2).toUpperCase() : 'ST'}
            </Text>
          </View>

          <View style={{ flex: 1, gap: 4 }}>
            <View style={styles.nameRow}>
              <Text style={styles.studentName}>{data.profile.name}</Text>
              <Badge label="Active Student" variant="success" />
            </View>
            <Text style={styles.studentEmail}>{data.profile.email}</Text>
            <Text style={styles.studentSub}>
              ID: {data.profile.studentId} • {data.profile.department}
            </Text>
          </View>

          <Button
            title="Edit Profile"
            variant="outline"
            onPress={() => {
              setName(data.profile.name);
              setStudentId(data.profile.studentId);
              setDepartment(data.profile.department);
              setYear(data.profile.year);
              setSemester(data.profile.semester);
              setModalVisible(true);
            }}
          />
        </View>
      </Card>

      {/* ACADEMIC STANDING GRID */}
      <Text style={styles.sectionTitle}>Academic Information</Text>

      <View style={styles.infoGrid}>
        <Card style={styles.infoCard}>
          <Ionicons name="business-outline" size={24} color={colors.accent} />
          <Text style={styles.infoLabel}>Department</Text>
          <Text style={styles.infoValue}>{data.profile.department}</Text>
        </Card>

        <Card style={styles.infoCard}>
          <Ionicons name="calendar-outline" size={24} color={colors.accent} />
          <Text style={styles.infoLabel}>Academic Year</Text>
          <Text style={styles.infoValue}>{data.profile.year}</Text>
        </Card>

        <Card style={styles.infoCard}>
          <Ionicons name="school-outline" size={24} color={colors.accent} />
          <Text style={styles.infoLabel}>Current Term</Text>
          <Text style={styles.infoValue}>{data.profile.semester}</Text>
        </Card>

        <Card style={styles.infoCard}>
          <Ionicons name="ribbon-outline" size={24} color={colors.status.success} />
          <Text style={styles.infoLabel}>Cumulative GPA</Text>
          <Text style={styles.infoValue}>{data.profile.gpa.toFixed(2)} / 4.0</Text>
        </Card>
      </View>

      {/* EDIT PROFILE MODAL */}
      <Modal visible={modalVisible} title="Edit Student Profile" onClose={() => setModalVisible(false)}>
        <Input label="Full Name" value={name} onChangeText={setName} />
        <Input label="Student Roll / ID" value={studentId} onChangeText={setStudentId} />
        <Input label="Department" value={department} onChangeText={setDepartment} />
        <Input label="Academic Year" value={year} onChangeText={setYear} placeholder="e.g. 3rd Year" />
        <Input label="Current Semester" value={semester} onChangeText={setSemester} placeholder="e.g. Semester 5" />

        <View style={styles.modalBtnRow}>
          <Button title="Cancel" variant="outline" onPress={() => setModalVisible(false)} style={{ flex: 1 }} />
          <Button title="Save Profile" onPress={handleSaveProfile} style={{ flex: 1 }} />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  heroCard: {
    padding: 24,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 18,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: colors.textInverse,
    fontSize: 22,
    fontWeight: '800',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  studentName: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  studentEmail: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  studentSub: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 8,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  infoCard: {
    flex: 1,
    minWidth: 220,
    gap: 6,
  },
  infoLabel: {
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '600',
    marginTop: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  modalBtnRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
});
