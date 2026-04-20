import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StackRoute, TabRoute} from '../NavigationRoutes';
import {StackNav, TabNav} from '../NavigationKeys';

const Profile = createNativeStackNavigator();

export default function ProfileNav() {
  return (
    <Profile.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Profile.Screen
        name={TabNav.ProfileTab}
        component={TabRoute.ProfileTab}
      />

      <Profile.Screen
        name={StackNav.PrivateInfo}
        component={StackRoute.PrivateInfo}
      />
    </Profile.Navigator>
  );
}
