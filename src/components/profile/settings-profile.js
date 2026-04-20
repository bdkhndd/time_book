import {
  StyleSheet,
  TouchableOpacity,
  View,
  FlatList,
  Switch,
} from 'react-native';
import React, {useContext, useState} from 'react';
import CText from '../common/CText';
import {Settings} from '../../common/test';
import {styles} from '../../themes';
import {useDispatch, useSelector} from 'react-redux';
import Spacer from '../../common/spacer';
import {THEME, moderateScale} from '../../common/constants';
import LinearGradient from 'react-native-linear-gradient';
import {setAsyncStorageData} from '../../utils/helpers';
import {changeThemeAction} from '../../redux/action/themeAction';
import {deleteToken, removeUserId} from '../../utils/asyncstorage';
import {StackNav, TabNav} from '../../navigation/NavigationKeys';
import {AuthContext} from '../../context/AuthContext/authContext';
import {useNavigation} from '@react-navigation/native';
import LogOut from '../models/LogOut';

const SettingsProfile = () => {
  const navigation = useNavigation();
  const colors = useSelector(state => state.theme.theme);
  const [isEnabled, setIsEnabled] = useState(true);
  const {
    handlers: {signOut},
  } = useContext(AuthContext);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);
  const dispatch = useDispatch();

  const onPressLightTheme = () => {
    setAsyncStorageData(THEME, 'light');
    dispatch(changeThemeAction(colors.light));
  };

  const onPressDarkTheme = () => {
    setAsyncStorageData(THEME, 'dark');
    dispatch(changeThemeAction(colors.dark));
  };

  const toggleSwitchTheme = val => {
    if (val) {
      onPressDarkTheme();
    } else {
      onPressLightTheme();
    }
    setIsEnabled(previousState => !previousState);
  };

  const handlePressItems = item => {
    const {id} = item;
    if (id == 10) {
      deleteToken();
      removeUserId();

      navigation.navigate(TabNav.HomeTab, signOut());
      return true;
    } else if (id == 1) {
      navigation.navigate(StackNav.PrivateInfo);
    }
  };
  const renderItems = ({item, index}) => {
    const {
      name,
      icon,
      rightIcon,
      rightIconType,
      gradientColor,
      status,
      disable,
    } = item;

    return (
      <>
        <TouchableOpacity
          key={index}
          disabled={disable}
          onPress={() => handlePressItems(item)}
          style={[
            localStyles.itemStyle,
            {
              backgroundColor: colors.white,
            },
          ]}>
          <View style={[styles.rowStart]}>
            <LinearGradient colors={gradientColor} style={[localStyles.icon]}>
              {icon}
            </LinearGradient>
            <View style={[styles.pl12]}>
              <CText
                color={!status ? colors.gray900 : colors.red500}
                type={'s14'}>
                {name}
              </CText>
            </View>
          </View>
          <>
            {rightIconType === 'arrow' ? (
              <View style={[localStyles.icon]}>{rightIcon}</View>
            ) : (
              <Switch
                trackColor={{false: colors.gray200, true: colors.primary700}}
                onValueChange={toggleSwitch}
                value={isEnabled}
                style={localStyles.switch}
              />
            )}
          </>
        </TouchableOpacity>
      </>
    );
  };
  return (
    <>
      <CText
        style={{textTransform: 'uppercase'}}
        lineHeight={12}
        type={'r10'}
        fontWeight={'600'}>
        Тохиргоо
      </CText>
      <Spacer height={12} />
      <FlatList
        data={Settings}
        renderItem={renderItems}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
      />

      <LogOut />
    </>
  );
};

export default SettingsProfile;

const localStyles = StyleSheet.create({
  itemStyle: {
    ...styles.rowSpaceBetween,
    ...styles.mb4,
    ...styles.ph12,
    ...styles.pv8,
    borderRadius: moderateScale(12),
    shadowColor: 'rgba(105, 121, 142, 0.04)',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 3,
  },
  icon: {
    width: 40,
    height: 40,
    ...styles.center,
    borderRadius: moderateScale(999),
  },
  switch: {
    width: moderateScale(40),
    height: moderateScale(24),
    marginRight: 12,
  },
});
