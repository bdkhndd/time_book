import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import {styles} from '../../../themes';
import {Check1, Noncheck} from '../../../assets/svgs';
import {moderateScale} from '../../../common/constants';
import {useSelector} from 'react-redux';

const CreateLiveStockComponent = ({data, index, onPress, isSelect}) => {
  const colors = useSelector(state => state.theme.theme);
  const {title} = data;

  return (
    <TouchableOpacity
      key={index}
      onPress={() => onPress(index)}
      style={[
        localStyles.container,
        {
          backgroundColor: colors.white,
          borderColor: colors.gray200,
        },
      ]}>
      <CText
        color={colors.gray900}
        lineHeight={24}
        fontWeight={'400'}
        type={'r16'}>
        {title}
      </CText>
      <View style={[localStyles.iconContainer]}>
        {isSelect == index ? <Check1 /> : <Noncheck />}
      </View>
    </TouchableOpacity>
  );
};

export default CreateLiveStockComponent;

const localStyles = StyleSheet.create({
  container: {
    ...styles.rowSpaceBetween,
    borderRadius: moderateScale(8),
    borderWidth: moderateScale(1),
    ...styles.pv12,
    ...styles.ph16,
  },
  iconContainer: {
    ...styles.center,
  },
});
