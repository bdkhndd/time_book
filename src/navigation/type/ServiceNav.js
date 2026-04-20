import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StackRoute, TabRoute} from '../NavigationRoutes';
import {StackNav, TabNav} from '../NavigationKeys';

const ServiceNa = createNativeStackNavigator();

export default function ServiceNav() {
  return (
    <ServiceNa.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <ServiceNa.Screen
        name={TabNav.ServiceTab}
        component={TabRoute.ServiceTab}
      />
      <ServiceNa.Screen name={StackNav.Zurhai} component={StackRoute.Zurhai} />
      <ServiceNa.Screen
        name={StackNav.SearchService}
        component={StackRoute.SearchService}
      />
      <ServiceNa.Screen
        name={StackNav.Weather}
        component={StackRoute.Weather}
      />
      <ServiceNa.Screen name={StackNav.Survey} component={StackRoute.Survey} />
      <ServiceNa.Screen name={StackNav.Vote} component={StackRoute.Vote} />
      <ServiceNa.Screen
        name={StackNav.ComplaintList}
        component={StackRoute.ComplaintList}
      />
      <ServiceNa.Screen
        name={StackNav.ComplaintDetail}
        component={StackRoute.ComplaintDetail}
      />
      <ServiceNa.Screen
        name={StackNav.MyCreateScreen}
        component={StackRoute.MyCreateScreen}
      />
      <ServiceNa.Screen
        name={StackNav.EcologyScreen}
        component={StackRoute.EcologyScreen}
      />
    </ServiceNa.Navigator>
  );
}
