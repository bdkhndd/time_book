import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StackRoute} from '../NavigationRoutes';
import {StackNav} from '../NavigationKeys';
import AuthStack from './AuthStack';

const Stack = createNativeStackNavigator();

export default function StackNavigation() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={StackNav.Splash}>
      <Stack.Screen name={StackNav.TabBar} component={StackRoute.TabBar} />

      <Stack.Screen name={StackNav.Auth} component={AuthStack} />
      <Stack.Screen name={StackNav.Details} component={StackRoute.Details} />

      <Stack.Screen
        name={StackNav.InviteFriend}
        component={StackRoute.InviteFriend}
      />

      <Stack.Screen name={StackNav.Terms} component={StackRoute.Terms} />

      <Stack.Screen name={StackNav.Contact} component={StackRoute.Contact} />

      <Stack.Screen
        name={StackNav.NotificationDetail}
        component={StackRoute.NotificationDetail}
      />
      <Stack.Screen
        name={StackNav.CurrencyDetail}
        component={StackRoute.CurrencyDetail}
      />
      <Stack.Screen
        name={StackNav.SearchScreen}
        component={StackRoute.SearchScreen}
      />
      <Stack.Screen
        name={StackNav.EventDetail}
        component={StackRoute.EventDetail}
      />
      <Stack.Screen
        name={StackNav.CourseDetail}
        component={StackRoute.CourseDetail}
      />
      <Stack.Screen
        name={StackNav.CourseList}
        component={StackRoute.CourseList}
      />
      <Stack.Screen
        name={StackNav.NewsDetail}
        component={StackRoute.NewsDetail}
      />
      <Stack.Screen
        name={StackNav.ArticleList}
        component={StackRoute.ArticleList}
      />
      <Stack.Screen
        name={StackNav.ArticleDetail}
        component={StackRoute.ArticleDetail}
      />
      <Stack.Screen
        name={StackNav.AdviceDetail}
        component={StackRoute.AdviceDetail}
      />
      <Stack.Screen
        name={StackNav.WorkScreen}
        component={StackRoute.WorkScreen}
      />
      <Stack.Screen
        name={StackNav.WorkDetail}
        component={StackRoute.WorkDetail}
      />
      <Stack.Screen
        name={StackNav.RawMaterialScreen}
        component={StackRoute.RawMaterialScreen}
      />
      <Stack.Screen
        name={StackNav.OurCompany}
        component={StackRoute.OurCompany}
      />
      <Stack.Screen name={StackNav.Dan} component={StackRoute.Dan} />
      <Stack.Screen name={StackNav.Sos} component={StackRoute.Sos} />
      <Stack.Screen name={StackNav.Tour} component={StackRoute.Tour} />
      <Stack.Screen
        name={StackNav.CreateTour}
        component={StackRoute.CreateTour}
      />
      <Stack.Screen
        name={StackNav.TourDetail}
        component={StackRoute.TourDetail}
      />
      <Stack.Screen
        name={StackNav.Goverment}
        component={StackRoute.Goverment}
      />
      <Stack.Screen
        name={StackNav.GovermentServiceScreen}
        component={StackRoute.GovermentServiceScreen}
      />
      <Stack.Screen
        name={StackNav.GovermentDetail}
        component={StackRoute.GovermentDetail}
      />
      <Stack.Screen
        name={StackNav.LiveStock}
        component={StackRoute.LiveStock}
      />
      <Stack.Screen
        name={StackNav.CreateLiveStock}
        component={StackRoute.CreateLiveStock}
      />
      <Stack.Screen
        name={StackNav.SelectBreed}
        component={StackRoute.SelectBreed}
      />
      <Stack.Screen
        name={StackNav.SelectSex}
        component={StackRoute.SelectSex}
      />
      <Stack.Screen
        name={StackNav.RegisterLiveStock}
        component={StackRoute.RegisterLiveStock}
      />
      <Stack.Screen
        name={StackNav.Desertification}
        component={StackRoute.Desertification}
      />
      <Stack.Screen
        name={StackNav.NoosScreen}
        component={StackRoute.NoosScreen}
      />
      <Stack.Screen
        name={StackNav.ArisScreen}
        component={StackRoute.ArisScreen}
      />
      <Stack.Screen
        name={StackNav.ForestManagement}
        component={StackRoute.ForestManagement}
      />
      <Stack.Screen
        name={StackNav.EcologyChild}
        component={StackRoute.EcologyChild}
      />
    </Stack.Navigator>
  );
}
