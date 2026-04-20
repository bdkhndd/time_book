import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import {styles} from '../../../themes';
import {ChevronRight} from '../../../assets/svgs';
import {moderateScale} from '../../../common/constants';
import {useSelector} from 'react-redux';

const List = ({data, index, onPress}) => {
  const colors = useSelector(state => state.theme.theme);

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
      <CText
        color={colors.gray950}
        lineHeight={20}
        fontWeight={'400'}
        type={'r14'}>
        Малчдад зориулсан үйлчилгээ
      </CText>
      <View style={[localStyles.iconContainer]}>
        <ChevronRight width={20} height={20} />
      </View>
    </TouchableOpacity>
  );
};

export default List;

const localStyles = StyleSheet.create({
  container: {
    ...styles.rowSpaceBetween,
    borderRadius: moderateScale(12),
    paddingVertical: 7,
    paddingRight: 8,
    paddingLeft: 16,
    shadowColor: 'rgba(105, 121, 142, 0.12)',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 3,
  },
  iconContainer: {
    ...styles.center,
    width: 40,
    height: 40,
  },
});
