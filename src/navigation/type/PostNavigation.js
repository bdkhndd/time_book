import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StackRoute, TabRoute} from '../NavigationRoutes';
import {StackNav, TabNav} from '../NavigationKeys';

const Post = createNativeStackNavigator();

export default function PostNavigation() {
  return (
    <Post.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Post.Screen name={TabNav.PostTab} component={TabRoute.PostTab} />
    </Post.Navigator>
  );
}
