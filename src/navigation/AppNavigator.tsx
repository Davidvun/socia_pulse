import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import { Colors, Radius } from '../theme';

import DashboardScreen from '../screens/DashboardScreen';
import PostsScreen from '../screens/PostsScreen';
import CommentsScreen from '../screens/CommentsScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import CreateScreen from '../screens/CreateScreen';

const Tab = createBottomTabNavigator();

const NAV_THEME = {
  dark: true,
  colors: {
    primary: Colors.accent,
    background: Colors.bg,
    card: Colors.bgCard,
    text: Colors.textPrimary,
    border: Colors.border,
    notification: Colors.danger,
  },
};

interface TabIconProps {
  icon: string;
  label: string;
  focused: boolean;
  isCreate?: boolean;
}

function TabIcon({ icon, label, focused, isCreate }: TabIconProps) {
  if (isCreate) {
    return (
      <View style={styles.createTabIcon}>
        <Text style={styles.createTabIconText}>{icon}</Text>
      </View>
    );
  }

  return (
    <View style={styles.tabIconWrapper}>
      <Text style={[styles.tabIcon, focused && styles.tabIconActive]}>
        {icon}
      </Text>
      <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
        {label}
      </Text>
      {focused && <View style={[styles.tabDot, { backgroundColor: Colors.accent }]} />}
    </View>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer theme={NAV_THEME}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarShowLabel: false,
          tabBarBackground: () => (
            Platform.OS === 'ios' ? (
              <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />
            ) : (
              <View style={[StyleSheet.absoluteFill, { backgroundColor: Colors.bgCard + 'f5' }]} />
            )
          ),
        }}
      >
        <Tab.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon icon="⊞" label="Home" focused={focused} />
            ),
          }}
        />
        <Tab.Screen
          name="Posts"
          component={PostsScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon icon="📄" label="Posts" focused={focused} />
            ),
          }}
        />
        <Tab.Screen
          name="Create"
          component={CreateScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon icon="+" label="Create" focused={focused} isCreate />
            ),
          }}
        />
        <Tab.Screen
          name="Comments"
          component={CommentsScreen}
          options={{
            tabBarBadge: 4,
            tabBarBadgeStyle: {
              backgroundColor: Colors.danger,
              fontSize: 10,
              fontWeight: 'bold',
              minWidth: 16,
              height: 16,
              lineHeight: 16,
            },
            tabBarIcon: ({ focused }) => (
              <TabIcon icon="💬" label="Comments" focused={focused} />
            ),
          }}
        />
        <Tab.Screen
          name="Analytics"
          component={AnalyticsScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon icon="📊" label="Analytics" focused={focused} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    height: Platform.OS === 'ios' ? 84 : 64,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 8,
    elevation: 0,
  },
  tabIconWrapper: {
    alignItems: 'center',
    gap: 3,
    paddingTop: 2,
  },
  tabIcon: {
    fontSize: 22,
    opacity: 0.45,
  },
  tabIconActive: {
    opacity: 1,
  },
  tabLabel: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 10,
    color: Colors.textMuted,
  },
  tabLabelActive: {
    color: Colors.accent,
    fontFamily: 'DMSans_700Bold',
  },
  tabDot: {
    width: 4, height: 4,
    borderRadius: 2,
    marginTop: 1,
  },
  createTabIcon: {
    width: 48, height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -18,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  createTabIconText: {
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold',
    lineHeight: 30,
  },
});
