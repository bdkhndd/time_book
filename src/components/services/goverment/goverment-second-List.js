import {StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import {styles} from '../../../themes';
import {moderateScale} from '../../../common/constants';
import {useSelector} from 'react-redux';

const GovermentSecondList = ({data, index, onPress}) => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <TouchableOpacity
      key={index}
      onPress={onPress}
      style={[
        localStyles.container,
        {
          backgroundColor: colors.white,
          borderColor: colors.gray200,
        },
      ]}>
      <CText color={colors.gray950} lineHeight={20} type={'m14'}>
        Малчдад зориулсан үйлчилгээ
      </CText>
    </TouchableOpacity>
  );
};

export default GovermentSecondList;

const localStyles = StyleSheet.create({
  container: {
    ...styles.rowSpaceBetween,
    borderRadius: moderateScale(12),
    ...styles.p16,
    borderWidth: moderateScale(1),
  },
});
