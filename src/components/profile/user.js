import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../common/constants';
import CText from '../common/CText';
import {styles} from '../../themes';
import {useSelector} from 'react-redux';
import {ChevronRight} from '../../assets/svgs';
import {SlicedName} from '../../utils/shortDate';
import {fLogoMain} from '../../utils/formatTime';

const User = ({user}) => {
  const colors = useSelector(state => state.theme.theme);
  const {last_name, first_name, email, profile_photo} = user;

  return (
    <TouchableOpacity
      style={[
        localStyles.container,
        {backgroundColor: colors.white, borderColor: colors.gray100},
      ]}>
      <View style={[styles.rowStart]}>
        <FastImage
          style={localStyles.imageStyle}
          source={profile_photo ? {uri: profile_photo} : fLogoMain()}
          resizeMode={FastImage.resizeMode.cover}
        />

        <View style={[styles.pl12]}>
          <CText
            fontWeight={'600'}
            color={colors.gray950}
            lineHeight={24}
            type={'s16'}>
            {SlicedName(first_name, last_name)}
          </CText>
          <CText
            align={'right'}
            fontWeight={'400'}
            color={colors.gray500}
            type={'r12'}>
            {email}
          </CText>
        </View>
      </View>
      <View style={[styles.center, {width: 40, height: 40}]}>
        <ChevronRight width={20} height={20} />
      </View>
    </TouchableOpacity>
  );
};

export default User;

const localStyles = StyleSheet.create({
  container: {
    ...styles.rowSpaceBetween,
    ...styles.p8,
    borderRadius: moderateScale(16),
    borderWidth: moderateScale(1),
  },
  imageStyle: {
    height: moderateScale(48),
    width: moderateScale(48),
    borderRadius: moderateScale(8),
  },
});
