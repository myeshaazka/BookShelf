import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeScreen from '../screens/HomeScreen';
import ExploreScreen from '../screens/ExploreScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import AboutScreen from '../screens/AboutScreen';
import { useFavorites } from '../context/FavoritesContext';
import { colors, fonts } from '../theme';

const Tab = createBottomTabNavigator();

const TAB_CONFIG = {
  Home: { label: 'Beranda', active: 'home', inactive: 'home-outline' },
  Explore: { label: 'Jelajahi', active: 'compass', inactive: 'compass-outline' },
  Favorites: { label: 'Favorit', active: 'heart', inactive: 'heart-outline' },
  Categories: { label: 'Kategori', active: 'grid', inactive: 'grid-outline' },
  About: { label: 'Tentang', active: 'person', inactive: 'person-outline' },
};

export default function TabNavigator() {
  const insets = useSafeAreaInsets();
  const { favorites } = useFavorites();

  const bottomInset = insets.bottom > 0 ? insets.bottom : Platform.OS === 'android' ? 8 : 6;
  const barHeight = 54 + bottomInset;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const config = TAB_CONFIG[route.name] || TAB_CONFIG.Home;

        return {
          headerShown: false,
          tabBarActiveTintColor: colors.accent,
          tabBarInactiveTintColor: colors.secondary,
          tabBarHideOnKeyboard: true,
          tabBarLabel: config.label,
          tabBarLabelStyle: styles.label,
          tabBarItemStyle: styles.item,
          tabBarStyle: [
            styles.tabBar,
            {
              height: barHeight,
              paddingBottom: bottomInset,
            },
          ],
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? config.active : config.inactive}
              size={21}
              color={color}
              style={styles.icon}
            />
          ),
        };
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          tabBarBadge: favorites.length > 0 ? favorites.length : undefined,
          tabBarBadgeStyle: styles.badge,
        }}
      />
      <Tab.Screen name="Categories" component={CategoriesScreen} />
      <Tab.Screen name="About" component={AboutScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    elevation: 0,
    shadowOpacity: 0,
    paddingTop: 6,
  },
  item: {
    paddingVertical: 2,
  },
  icon: {
    marginBottom: -1,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 10,
    marginTop: 2,
  },
  badge: {
    backgroundColor: colors.accent,
    color: colors.white,
    fontFamily: fonts.semibold,
    fontSize: 9.5,
    minWidth: 16,
    height: 16,
    lineHeight: 16,
  },
});
