import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {TabRoute} from '../NavigationRoutes';
import {TabNav} from '../NavigationKeys';

const Calendar = createNativeStackNavigator();

export default function FriendNavigation() {
  return (
    <Calendar.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Calendar.Screen name={TabNav.FriendTab} component={TabRoute.FriendTab} />
    </Calendar.Navigator>
  );
}
