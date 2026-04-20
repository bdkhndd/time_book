import {StyleSheet, View} from 'react-native';
import React, {memo} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useSelector} from 'react-redux';

// Local Imports
import {commonColor, styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import CText from '../../components/common/CText';
import {
  Heart,
  Heart_ACTIVE,
  HOME_ICON,
  HOME_ICON_ACTIVE,
  ORDER,
  ORDER_ACTIVE,
  Profile_icon,
  Profile_icon_ACTIVE,
} from '../../assets/svgs';
import {TabNav} from '../NavigationKeys';
import strings from '../../i18n/strings';
import HomeNavigator from './HomeNavigator';
import PostNavigation from './PostNavigation';
import ServiceNav from './ServiceNav';
import ProfileNav from './ProfileNav';

export default function TabBarNavigation() {
  const colors = useSelector(state => state.theme.theme);
  const Tab = createBottomTabNavigator();

  const TabText = memo(({IconType, label, focused}) => (
    <View style={localStyle.tabViewContainer}>
      <View style={[{width: 32, height: 32}, styles.mt8]}>{IconType}</View>
      <CText
        align={'center'}
        numberOfLines={1}
        color={focused ? colors.gray950 : commonColor.gray600}
        type={'m10'}>
        {label}
      </CText>
    </View>
  ));

  return (
    <>
      <Tab.Navigator
        screenOptions={{
          tabBarHideOnKeyboard: true,
          headerShown: false,
          tabBarStyle: [
            localStyle.tabBarStyle,
            {
              backgroundColor: colors.backgroundColor,
              height: moderateScale(80),
            },
          ],
          tabBarShowLabel: false,
        }}
        initialRouteName={HomeNavigator}>
        <Tab.Screen
          name={TabNav.HomeTab}
          component={HomeNavigator}
          options={{
            tabBarIcon: ({focused}) => (
              <TabText
                IconType={focused ? <HOME_ICON_ACTIVE /> : <HOME_ICON />}
                focused={focused}
                label={strings.home}
              />
            ),
          }}
        />
        <Tab.Screen
          name={TabNav.ServiceTab}
          component={ServiceNav}
          options={{
            tabBarIcon: ({focused}) => (
              <TabText
                IconType={focused ? <ORDER_ACTIVE /> : <ORDER />}
                focused={focused}
                label={strings.service}
              />
            ),
          }}
        />

        <Tab.Screen
          name={TabNav.PostTab}
          component={PostNavigation}
          options={{
            tabBarIcon: ({focused}) => (
              <TabText
                IconType={focused ? <Heart_ACTIVE /> : <Heart />}
                focused={focused}
                label={strings.cart}
              />
            ),
          }}
        />

        <Tab.Screen
          name={TabNav.ProfileTab}
          component={ProfileNav}
          options={{
            tabBarIcon: ({focused}) => (
              <TabText
                IconType={focused ? <Profile_icon_ACTIVE /> : <Profile_icon />}
                focused={focused}
                label={strings.profile}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </>
  );
}

const localStyle = StyleSheet.create({
  tabBarStyle: {
    height: moderateScale(60),
    borderTopWidth: 0,
  },
  tabViewContainer: {
    ...styles.flexCenter,
  },
});
