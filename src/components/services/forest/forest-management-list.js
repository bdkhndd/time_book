import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import {styles} from '../../../themes';
import {ChevronRight} from '../../../assets/svgs';
import {moderateScale} from '../../../common/constants';
import {useSelector} from 'react-redux';

const ForestManagementList = ({data, index, onPress}) => {
  const colors = useSelector(state => state.theme.theme);
  const {title, icon} = data;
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
      <View style={[styles.rowStart]}>
        {icon && <View style={[styles.mr12]}>{icon}</View>}
        <CText
          color={colors.gray950}
          lineHeight={20}
          fontWeight={'400'}
          type={'r14'}>
          {title}
        </CText>
      </View>
      <View style={[localStyles.iconContainer]}>
        <ChevronRight width={20} height={20} />
      </View>
    </TouchableOpacity>
  );
};

export default ForestManagementList;

const localStyles = StyleSheet.create({
  container: {
    ...styles.rowSpaceBetween,
    borderRadius: moderateScale(12),
    paddingVertical: 7,
    paddingRight: 8,
    paddingLeft: 16,
    borderWidth: moderateScale(1),
  },
  iconContainer: {
    ...styles.center,
    width: 40,
    height: 40,
  },
});
