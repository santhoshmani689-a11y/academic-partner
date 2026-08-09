import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebaseLogin';

import Login from './app/src/Login';
import Register from './app/src/Register';

import { ResponsiveLayout, NavTab } from './app/src/components/layout/ResponsiveLayout';
import { AcademicDataState, AcademicService } from './app/src/services/academicService';
import { colors } from './app/src/theme/colors';

import Dashboard from './app/src/Dashboard';
import { SubjectsScreen } from './app/src/screens/SubjectsScreen';
import { CoursesScreen } from './app/src/screens/CoursesScreen';
import { AcademicRecordsScreen } from './app/src/screens/AcademicRecordsScreen';
import { SearchScreen } from './app/src/screens/SearchScreen';
import { ProfileScreen } from './app/src/screens/ProfileScreen';
import { SettingsScreen } from './app/src/screens/SettingsScreen';
import Timetable from './app/src/Timetable';
import Notes from './app/src/Notes';
import DailySchedule from './app/src/DailySchedule';

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentTab, setCurrentTab] = useState<NavTab>('Dashboard');
  const [academicData, setAcademicData] = useState<AcademicDataState | null>(null);

  const refreshAcademicData = async () => {
    try {
      const freshData = await AcademicService.getAcademicData();
      setAcademicData(freshData);
    } catch (e) {
      console.error('Error refreshing academic data:', e);
    }
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        await refreshAcademicData();
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  // Authenticated Portal View
  if (user && academicData) {
    return (
      <ResponsiveLayout
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        userEmail={user.email || undefined}
        studentName={academicData.profile.name}
      >
        {currentTab === 'Dashboard' && (
          <Dashboard data={academicData} onNavigateToTab={setCurrentTab} />
        )}
        {currentTab === 'Subjects' && (
          <SubjectsScreen data={academicData} onRefreshData={refreshAcademicData} />
        )}
        {currentTab === 'Courses' && (
          <CoursesScreen data={academicData} onRefreshData={refreshAcademicData} />
        )}
        {currentTab === 'Records' && (
          <AcademicRecordsScreen data={academicData} />
        )}
        {currentTab === 'Search' && (
          <SearchScreen data={academicData} onNavigateToTab={setCurrentTab} />
        )}
        {currentTab === 'Profile' && (
          <ProfileScreen data={academicData} onRefreshData={refreshAcademicData} />
        )}
        {currentTab === 'Settings' && (
          <SettingsScreen data={academicData} onRefreshData={refreshAcademicData} />
        )}
        {currentTab === 'Timetable' && (
          <Timetable data={academicData} onRefreshData={refreshAcademicData} />
        )}
        {currentTab === 'Notes' && (
          <Notes data={academicData} onRefreshData={refreshAcademicData} />
        )}
        {currentTab === 'DailySchedule' && (
          <DailySchedule data={academicData} onRefreshData={refreshAcademicData} />
        )}
      </ResponsiveLayout>
    );
  }

  // Guest / Authentication View
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
