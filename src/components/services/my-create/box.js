import {StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';

//redux
import {useSelector} from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';

//component
import CText from '../../common/CText';
import {styles} from '../../../themes';
import Spacer from '../../../common/spacer';
import {moderateScale} from '../../../common/constants';

const BoxComponent = ({item, onPress, index}) => {
  const colors = useSelector(state => state.theme.theme);

  const {name, icon, gradientColor} = item;
  return (
    <TouchableOpacity
      key={index}
      onPress={onPress}
      style={[
        localStyles.container,
        {
          backgroundColor: colors.white,
        },
      ]}>
      <LinearGradient colors={gradientColor} style={localStyles.icon}>
        {icon}
      </LinearGradient>
      <Spacer height={12} />
      <CText color={colors.black} align={'center'} type={'m12'}>
        {name}
      </CText>
    </TouchableOpacity>
  );
};

export default BoxComponent;

const localStyles = StyleSheet.create({
  container: {
    width: 111,
    height: 111,
    borderRadius: moderateScale(12),
    ...styles.mr15,
    ...styles.center,
  },
  icon: {
    width: 40,
    height: 40,
    ...styles.center,
    borderRadius: moderateScale(999),
  },
});
