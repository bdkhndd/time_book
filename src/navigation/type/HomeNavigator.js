import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StackRoute, TabRoute} from '../NavigationRoutes';
import {StackNav, TabNav} from '../NavigationKeys';

const Home = createNativeStackNavigator();

export default function HomeNavigator() {
  return (
    <Home.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Home.Screen name={TabNav.HomeTab} component={TabRoute.HomeTab} />
      <Home.Screen
        name={StackNav.Notification}
        component={StackRoute.Notification}
      />
      <Home.Screen
        name={StackNav.EventListAll}
        component={StackRoute.EventListAll}
      />
      <Home.Screen name={StackNav.NewsList} component={StackRoute.NewsList} />
    </Home.Navigator>
  );
}
