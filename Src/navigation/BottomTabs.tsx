import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Icon from 'react-native-vector-icons/Ionicons';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {

  return (

    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarIcon: ({ focused, color, size }) => {

          let iconName = '';

          if (route.name === 'Home') {
            iconName = focused
              ? 'home'
              : 'home-outline';

          } else if (route.name === 'Search') {

            iconName = focused
              ? 'search'
              : 'search-outline';

          } else if (route.name === 'Settings') {

            iconName = focused
              ? 'settings'
              : 'settings-outline';

          } else if (route.name === 'Profile') {

            iconName = focused
              ? 'person'
              : 'person-outline';
          }

          return (
            <Icon
              name={iconName}
              size={size}
              color={color}
            />
          );
        },

        tabBarActiveTintColor: '#2D6936',
        tabBarInactiveTintColor: 'gray',
      })}
    >

      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Search"
        component={SearchScreen}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />

    </Tab.Navigator>
  );
}

