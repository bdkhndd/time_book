import {StyleSheet, View} from 'react-native';
import React from 'react';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../common/constants';
import {commonColor, styles} from '../../themes';
import CText from './CText';
import variables from '../../constans/variables';
import {fLogoMain} from '../../utils/formatTime';

const LeadHead = ({user}) => {
  return (
    <View style={[styles.rowStart, styles.flex]}>
      <FastImage
        style={localStyles.imageStyle}
        source={
          user?.profile_photo
            ? {
                uri: `${variables.IMAGEURL}${user_data.profile_photo}`,
                headers: {Authorization: 'someAuthToken'},
                priority: FastImage.priority.normal,
              }
            : fLogoMain()
        }
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={[styles.pl12, styles.flex]}>
        <CText
          color={commonColor.gray500}
          fontWeight={'400'}
          lineHeight={16}
          type={'r12'}>
          {user?.first_name}
        </CText>
      </View>
    </View>
  );
};

export default LeadHead;

const localStyles = StyleSheet.create({
  imageStyle: {
    height: moderateScale(40),
    width: moderateScale(40),
    borderRadius: moderateScale(8),
  },
});
