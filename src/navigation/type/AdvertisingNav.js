import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StackRoute, TabRoute} from '../NavigationRoutes';
import {StackNav, TabNav} from '../NavigationKeys';

const Advertise = createNativeStackNavigator();

export default function AdvertisingNav() {
  return (
    <Advertise.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Advertise.Screen
        name={TabNav.AdvertisingTab}
        component={TabRoute.AdvertisingTab}
      />
      <Advertise.Screen
        name={StackNav.CategoryList}
        component={StackRoute.CategoryList}
      />
      <Advertise.Screen
        name={StackNav.AdsDetail}
        component={StackRoute.AdsDetail}
      />
    </Advertise.Navigator>
  );
}
