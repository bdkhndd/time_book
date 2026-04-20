import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {colors, commonColor, styles} from '../../themes';
import {useSelector} from 'react-redux';
import {moderateScale} from '../../common/constants';
import CText from '../common/CText';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';

const SignHeader = ({}) => {
  const navigation = useNavigation();

  const colors = useSelector(state => state.theme.theme);
  const onPressRegister = () => {
    // navigation.navigate(StackNav)
  };
  const onPressLogin = () => {
    navigation.navigate(StackNav.Auth);
  };
  return (
    <View style={localStyles.container}>
      <TouchableOpacity
        onPress={onPressLogin}
        style={[localStyles.buttons, {backgroundColor: colors.primary500}]}>
        <CText color={commonColor.white} type={'s14'}>
          Нэвтрэх
        </CText>
      </TouchableOpacity>
    </View>
  );
};

export default SignHeader;

const localStyles = StyleSheet.create({
  container: {
    ...styles.rowSpaceBetween,
    ...styles.pt10,
    ...styles.pb10,
  },
  buttons: {
    ...styles.flexCenter,
    ...styles.pv10,
    borderRadius: moderateScale(8),
  },
});
