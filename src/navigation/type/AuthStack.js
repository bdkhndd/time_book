import React from 'react';
import {StackNav} from '../NavigationKeys';
import {StackRoute} from '../NavigationRoutes';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={StackNav.Login}>
      <Stack.Screen name={StackNav.Login} component={StackRoute.Login} />

      <Stack.Screen
        name={StackNav.EnterInfo}
        component={StackRoute.EnterInfo}
      />
      <Stack.Screen
        name={StackNav.ResetPassword}
        component={StackRoute.ResetPassword}
      />
      <Stack.Screen name={StackNav.CheckPin} component={StackRoute.CheckPin} />
      <Stack.Screen
        name={StackNav.ConfirmOtp}
        component={StackRoute.ConfirmOtp}
      />
      <Stack.Screen name={StackNav.Register} component={StackRoute.Register} />
      <Stack.Screen
        name={StackNav.RepeatPassword}
        component={StackRoute.RepeatPassword}
      />
    </Stack.Navigator>
  );
}
