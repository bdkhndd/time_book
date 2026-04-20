import {StyleSheet, View} from 'react-native';
import React from 'react';
import {styles} from '../../themes';
import {TouchableOpacity} from 'react-native';
import CText from '../common/CText';
import {useSelector} from 'react-redux';
import {ChevronDown} from '../../assets/svgs';
import {moderateScale} from '../../common/constants';

const FilterButtons = () => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <View style={[localStyles.filterContainer]}>
      <TouchableOpacity
        style={[
          localStyles.filterButtons,
          styles.mr15,
          {borderColor: colors.gray200},
        ]}>
        <CText
          color={colors.gray500}
          lineHeight={20}
          fontWeight={'400'}
          type={'r14'}>
          Бүх байршил
        </CText>
        <ChevronDown width={16} height={16} />
      </TouchableOpacity>
      <TouchableOpacity
        style={[localStyles.filterButtons, {borderColor: colors.gray200}]}>
        <CText
          color={colors.gray500}
          lineHeight={20}
          fontWeight={'400'}
          type={'r14'}>
          Шинэ нь эхэндээ
        </CText>
        <ChevronDown width={16} height={16} />
      </TouchableOpacity>
    </View>
  );
};

export default FilterButtons;

const localStyles = StyleSheet.create({
  filterContainer: {
    ...styles.flex,
    ...styles.rowSpaceBetween,
    ...styles.ph16,
  },
  filterButtons: {
    borderWidth: moderateScale(1.28),
    ...styles.flex,
    borderRadius: moderateScale(8),
    ...styles.rowSpaceBetween,
    ...styles.pv12,
    ...styles.pl16,
    ...styles.pr12,
  },
});
