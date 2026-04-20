import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from './CText';
import {commonColor, styles} from '../../themes';
import {getHeight, moderateScale} from '../../common/constants';

const CustomButton = ({
  onPressButton,
  containerStyle,
  title,
  frontIcon,
  type,
  style,
  width,
  backgroundColor,
  textColor,
  isDisable = false,
  ...props
}) => {
  return (
    <TouchableOpacity
      disabled={isDisable}
      onPress={onPressButton}
      style={[
        localStyles.emptyButton,
        containerStyle,
        {width: width ? width : 'auto'},
        {backgroundColor: backgroundColor ? backgroundColor : null},
      ]}>
      {frontIcon && <View style={[styles.mr8]}>{frontIcon}</View>}
      <CText color={textColor} style={style} type={type} {...props}>
        {title}
      </CText>
    </TouchableOpacity>
  );
};

export default CustomButton;

const localStyles = StyleSheet.create({
  emptyButton: {
    height: getHeight(44),
    ...styles.rowCenter,
    borderRadius: moderateScale(8),
    borderWidth: moderateScale(1),
    borderColor: commonColor.grayScale1,
  },
});
