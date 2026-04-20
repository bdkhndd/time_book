import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../../../common/constants';
import CText from '../../../common/CText';
import {styles} from '../../../../themes';
import {useSelector} from 'react-redux';

const ProfileHeader = () => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <View style={[localStyles.container]}>
      <FastImage
        style={localStyles.imageStyles}
        source={require('../../../../assets/image/Post-Image.png')}
        resizeMode={FastImage.resizeMode.cover}
      />
      <CText
        color={colors.gray950}
        lineHeight={24}
        fontWeight={'600'}
        type={'s16'}>
        Энх-Оргил
      </CText>
      <CText lineHeight={20} color={colors.gray600} type={'m12'}>
        example@example.com
      </CText>
    </View>
  );
};

export default ProfileHeader;

const localStyles = StyleSheet.create({
  imageStyles: {
    width: moderateScale(100),
    height: moderateScale(100),
    borderRadius: moderateScale(999),
  },
  container: {
    ...styles.flexCenter,
  },
});
