import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {commonColor, styles} from '../themes';
import CText from './common/CText';
import {useSelector} from 'react-redux';
import {Icon_right, Right_Tiny_white} from '../assets/svgs';
import {moderateScale} from '../common/constants';

function SubHeader({
  title1,
  title2,
  onPressSeeAll,
  style,
  type,
  header = false,
  icon,
  type1,
  chevronRight,
  lastIcon,
  titleColors,
  seeAllColors,
  customIcon,
  insideText,
}) {
  const colors = useSelector(state => state.theme.theme);

  return (
    <View style={[localStyles.root, {...style}]}>
      <>
        {!!header && (
          <View
            style={[
              localStyles.paragraph,
              {
                borderColor: colors.dark
                  ? colors.carelyLogoColor
                  : colors.carelyLogoColor,
              },
            ]}>
            <CText type={type ? type : 'b16'} style={[styles.flex]}></CText>
          </View>
        )}
        {icon && <View style={[styles.mr2]}>{icon}</View>}
        <CText
          lineHeight={28}
          fontWeight={'600'}
          color={titleColors ? titleColors : commonColor.gray950}
          type={type ? type : 'm14'}
          style={[styles.flex]}>
          {title1}
          {insideText && (
            <CText fontWeight={'600'} type={'s12'}>
              {insideText}
            </CText>
          )}
        </CText>
      </>
      {!!title2 && (
        <View style={styles.rowCenter}>
          {!!lastIcon && lastIcon}
          <TouchableOpacity
            style={[lastIcon && {marginLeft: moderateScale(4)}]}
            onPress={onPressSeeAll}>
            <CText
              type={type1 ? type1 : 'm12'}
              color={seeAllColors ? seeAllColors : commonColor.primary500}>
              {title2}
            </CText>
          </TouchableOpacity>
          {chevronRight ? (
            <Icon_right width={moderateScale(12)} />
          ) : customIcon ? (
            customIcon
          ) : null}
        </View>
      )}
    </View>
  );
}

export default React.memo(SubHeader);

const localStyles = StyleSheet.create({
  root: {
    ...styles.rowSpaceBetween,
    // ...styles.mv15,
  },
  paragraph: {
    borderLeftWidth: 3,
    ...styles.mr10,
  },
});
