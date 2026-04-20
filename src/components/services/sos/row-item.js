import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import {styles} from '../../../themes';
import {useSelector} from 'react-redux';
import {moderateScale} from '../../../common/constants';

const RowSosItem = ({data, index, onPress, longPress}) => {
  const {title, icon} = data;
  const colors = useSelector(state => state.theme.theme);

  return (
    <TouchableOpacity
      onLongPress={longPress}
      onPress={onPress}
      style={[localStyles.container, {backgroundColor: colors.white}]}>
      <View style={[styles.mr15]}>{icon}</View>
      <CText
        color={colors.gray800}
        type={'m18'}
        lineHeight={28}
        align={'center'}>
        {title}
      </CText>
    </TouchableOpacity>
  );
};

export default RowSosItem;

const localStyles = StyleSheet.create({
  container: {
    ...styles.rowStart,
    ...styles.pv16,
    paddingHorizontal: moderateScale(18),
    borderRadius: moderateScale(16),
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 4,
    // Android shadow
    elevation: 3,
  },
});
