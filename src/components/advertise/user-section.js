import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import FastImage from 'react-native-fast-image';
import variables from '../../constans/variables';
import {moderateScale} from '../../common/constants';
import {styles} from '../../themes';
import {ChevronRight} from '../../assets/svgs';
import {useSelector} from 'react-redux';
import {fLogoMain} from '../../utils/formatTime';

const UserSection = ({user_data}) => {
  const colors = useSelector(state => state.theme.theme);
  const {image, name, id} = user_data;
  return (
    <TouchableOpacity
      style={[localStyles.container, {borderColor: colors.gray100}]}>
      <View style={[styles.rowStart]}>
        <FastImage
          style={localStyles.profileImagesStyle}
          source={
            image ? {uri: `${variables.IMAGE_BAZAAR}${image}`} : fLogoMain()
          }
          resizeMode={FastImage.resizeMode.cover}
        />
        <View style={[styles.ml15]}>
          <CText fontWeight={'400'} type={'r12'} color={colors.gray500}>
            Зарын эзэн
          </CText>
          <CText
            fontWeight={'600'}
            lineHeight={24}
            type={'s16'}
            color={colors.gray950}>
            {name}
          </CText>
        </View>
      </View>
      <View>
        <ChevronRight width={24} height={24} />
      </View>
    </TouchableOpacity>
  );
};

export default UserSection;

const localStyles = StyleSheet.create({
  container: {
    ...styles.rowSpaceBetween,
    ...styles.ph16,
    ...styles.pv12,
    borderWidth: moderateScale(1),
    borderRadius: moderateScale(8),
  },
  profileImagesStyle: {
    height: moderateScale(48),
    borderRadius: moderateScale(999),
    width: moderateScale(48),
  },
});
