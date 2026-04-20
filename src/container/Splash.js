// Library Imports
import {StyleSheet} from 'react-native';
import React, {useEffect} from 'react';
import {useSelector} from 'react-redux';
import {ActivityIndicator} from 'react-native';
import SplashScreen from 'react-native-splash-screen';

// Local Imports
import {StackNav} from '../navigation/NavigationKeys';
import CSafeAreaView from '../components/common/CSafeAreaView';
import {styles} from '../themes';

const Splash = ({navigation}) => {
  const color = useSelector(state => state.theme.theme);
  useEffect(() => {
    SplashScreen.hide();
    navigation.replace(StackNav.TabBar);
  }, []);

  return (
    <CSafeAreaView style={localStyles.container}>
      <ActivityIndicator size="large" color={color.darkColor} />
    </CSafeAreaView>
  );
};

export default Splash;

const localStyles = StyleSheet.create({
  container: {
    ...styles.itemsCenter,
    ...styles.flex,
    ...styles.justifyCenter,
  },
});
