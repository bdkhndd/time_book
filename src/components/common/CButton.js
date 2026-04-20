//Library Imports
import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {useSelector} from 'react-redux';

//Local Imports
import {getHeight, moderateScale} from '../../common/constants';
import {commonColor, styles} from '../../themes';
import CText from './CText';

export default function CButton({
  title,
  type,
  color,
  onPress,
  containerStyle,
  style,
  icon = null,
  frontIcon = null,
  bgColor = null,
  children,
  disabled = false,
  active = false,
  ...props
}) {
  const colors = useSelector(state => state.theme.theme);
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[
        localStyle.btnContainer,
        styles.rowCenter,
        containerStyle,
        !active
          ? {backgroundColor: colors.primary700}
          : {backgroundColor: colors.primary700},
      ]}
      onPress={onPress}
      {...props}>
      {frontIcon}
      <CText
        lineHeight={24}
        type={type}
        fontWeight={'600'}
        style={style}
        color={!active ? colors.white : colors.white}>
        {title}
      </CText>
      {icon}
      {children}
    </TouchableOpacity>
  );
}
export function CButtonCommon({
  title,
  type,
  onPress,
  containerStyle,
  style,
  icon = null,
  frontIcon = null,
  bgColor = null,
  children,
  disabled = false,
  active = false,
  fontWeight,
  height = null,
  lineHeight,
  width,
  ...props
}) {
  const colors = useSelector(state => state.theme.theme);
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[
        localStyle.btnContainer,
        styles.rowCenter,
        containerStyle,
        bgColor ? {backgroundColor: bgColor} : {backgroundColor: colors.white},
        bgColor ? {borderColor: bgColor} : {borderColor: colors.gray100},
        width ? {width: width} : {width: null},
        {
          height: height || getHeight(48),
          borderWidth: !bgColor ? moderateScale(1.28) : 0,
        },
      ]}
      onPress={onPress}
      {...props}>
      {frontIcon}
      <CText
        lineHeight={lineHeight || 24}
        type={type}
        fontWeight={fontWeight || '600'}
        style={style}
        color={!bgColor ? colors.gray900 : colors.white}>
        {title}
      </CText>
      {icon}
      {children}
    </TouchableOpacity>
  );
}

const localStyle = StyleSheet.create({
  btnContainer: {
    borderRadius: moderateScale(8),
  },
});
