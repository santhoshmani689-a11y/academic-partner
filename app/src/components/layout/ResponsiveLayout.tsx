import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useWindowDimensions,
  SafeAreaView,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { auth } from '../../../../firebaseLogin';
import { signOut } from 'firebase/auth';

export type NavTab =
  | 'Dashboard'
  | 'Subjects'
  | 'Courses'
  | 'Records'
  | 'Search'
  | 'Profile'
  | 'Settings'
  | 'Timetable'
  | 'Notes'
  | 'DailySchedule';

interface ResponsiveLayoutProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  userEmail?: string;
  studentName?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'Dashboard', label: 'Dashboard', icon: 'grid-outline' },
  { id: 'Subjects', label: 'Subjects', icon: 'book-outline' },
  { id: 'Courses', label: 'Courses', icon: 'school-outline' },
  { id: 'Records', label: 'Academic Records', icon: 'document-text-outline' },
  { id: 'Search', label: 'Global Search', icon: 'search-outline' },
  { id: 'Profile', label: 'Student Profile', icon: 'person-outline' },
  { id: 'Timetable', label: 'Timetable', icon: 'time-outline' },
  { id: 'Notes', label: 'Notes', icon: 'create-outline' },
  { id: 'DailySchedule', label: 'Daily Schedule', icon: 'calendar-outline' },
  { id: 'Settings', label: 'Settings', icon: 'settings-outline' },
];

const MOBILE_BOTTOM_TABS: NavTab[] = ['Dashboard', 'Subjects', 'Courses', 'Records', 'Search', 'Profile'];

export const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({
  currentTab,
  onSelectTab,
  userEmail,
  studentName = 'Student',
  children,
}) => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* TOP HEADER */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.logoBadge}>
              <Ionicons name="school" size={20} color={colors.textInverse} />
            </View>
            <View>
              <Text style={styles.brandTitle}>Academic Partner</Text>
              <Text style={styles.brandSubtitle}>Student Management Portal</Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{studentName}</Text>
              <Text style={styles.userEmail}>{userEmail || auth.currentUser?.email || 'Student Account'}</Text>
            </View>

            <Pressable
              style={({ pressed }) => [styles.logoutBtn, pressed && styles.pressed]}
              onPress={handleLogout}
              hitSlop={8}
            >
              <Ionicons name="log-out-outline" size={20} color={colors.status.error} />
              {isDesktop && <Text style={styles.logoutText}>Logout</Text>}
            </Pressable>
          </View>
        </View>

        {/* BODY AREA */}
        <View style={styles.body}>
          {/* DESKTOP SIDEBAR */}
          {isDesktop && (
            <View style={styles.sidebar}>
              <ScrollView style={styles.sidebarScroll} showsVerticalScrollIndicator={false}>
                {NAV_ITEMS.map((item) => {
                  const isActive = currentTab === item.id;
                  return (
                    <Pressable
                      key={item.id}
                      style={[styles.sidebarItem, isActive && styles.sidebarItemActive]}
                      onPress={() => onSelectTab(item.id)}
                    >
                      <Ionicons
                        name={item.icon}
                        size={20}
                        color={isActive ? colors.accent : colors.textSecondary}
                      />
                      <Text style={[styles.sidebarLabel, isActive && styles.sidebarLabelActive]}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          )}

          {/* MAIN CONTENT CANVAS */}
          <View style={styles.contentCanvas}>
            <ScrollView
              contentContainerStyle={styles.contentScroll}
              showsVerticalScrollIndicator={false}
            >
              {children}
            </ScrollView>
          </View>
        </View>

        {/* MOBILE BOTTOM NAVIGATION BAR */}
        {!isDesktop && (
          <>
            {showMoreMenu && (
              <View style={styles.moreMenuOverlay}>
                <View style={styles.moreMenuContent}>
                  <Text style={styles.moreMenuTitle}>More Options</Text>
                  {NAV_ITEMS.filter((i) => !MOBILE_BOTTOM_TABS.includes(i.id)).map((item) => (
                    <Pressable
                      key={item.id}
                      style={styles.moreMenuItem}
                      onPress={() => {
                        setShowMoreMenu(false);
                        onSelectTab(item.id);
                      }}
                    >
                      <Ionicons name={item.icon} size={20} color={colors.textSecondary} />
                      <Text style={styles.moreMenuLabel}>{item.label}</Text>
                    </Pressable>
                  ))}
                  <Pressable
                    style={styles.closeMoreBtn}
                    onPress={() => setShowMoreMenu(false)}
                  >
                    <Text style={styles.closeMoreText}>Close</Text>
                  </Pressable>
                </View>
              </View>
            )}

            <View style={styles.bottomNav}>
              {MOBILE_BOTTOM_TABS.map((tabId) => {
                const navItem = NAV_ITEMS.find((i) => i.id === tabId)!;
                const isActive = currentTab === tabId;
                return (
                  <Pressable
                    key={tabId}
                    style={styles.bottomNavItem}
                    onPress={() => onSelectTab(tabId)}
                  >
                    <Ionicons
                      name={navItem.icon}
                      size={22}
                      color={isActive ? colors.accent : colors.textMuted}
                    />
                    <Text
                      style={[styles.bottomNavLabel, isActive && styles.bottomNavLabelActive]}
                      numberOfLines={1}
                    >
                      {navItem.label.split(' ')[0]}
                    </Text>
                  </Pressable>
                );
              })}

              <Pressable
                style={styles.bottomNavItem}
                onPress={() => setShowMoreMenu(true)}
              >
                <Ionicons name="ellipsis-horizontal-circle-outline" size={22} color={colors.textMuted} />
                <Text style={styles.bottomNavLabel}>More</Text>
              </Pressable>
            </View>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 64,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryLight,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoBadge: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandTitle: {
    color: colors.textInverse,
    fontSize: 17,
    fontWeight: '700',
  },
  brandSubtitle: {
    color: colors.textMuted,
    fontSize: 11,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  userInfo: {
    alignItems: 'flex-end',
  },
  userName: {
    color: colors.textInverse,
    fontSize: 14,
    fontWeight: '600',
  },
  userEmail: {
    color: colors.textMuted,
    fontSize: 11,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
  },
  logoutText: {
    color: colors.status.error,
    fontSize: 13,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.8,
  },

  body: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 240,
    backgroundColor: colors.surface,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    paddingVertical: 16,
  },
  sidebarScroll: {
    paddingHorizontal: 12,
  },
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    gap: 12,
    marginVertical: 2,
  },
  sidebarItemActive: {
    backgroundColor: colors.accentLight,
  },
  sidebarLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  sidebarLabelActive: {
    color: colors.accent,
    fontWeight: '700',
  },

  contentCanvas: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentScroll: {
    padding: Platform.OS === 'web' ? 24 : 16,
    paddingBottom: 40,
  },

  bottomNav: {
    height: 60,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  bottomNavItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  bottomNavLabel: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
  bottomNavLabelActive: {
    color: colors.accent,
    fontWeight: '700',
  },

  moreMenuOverlay: {
    position: 'absolute',
    bottom: 60,
    left: 0,
    right: 0,
    top: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  moreMenuContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    gap: 12,
  },
  moreMenuTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  moreMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  moreMenuLabel: {
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  closeMoreBtn: {
    marginTop: 10,
    alignSelf: 'center',
    paddingVertical: 8,
  },
  closeMoreText: {
    color: colors.accent,
    fontWeight: '600',
  },
});
