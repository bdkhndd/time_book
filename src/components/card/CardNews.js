import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {deviceWidth, moderateScale} from '../../common/constants';
import FastImage from 'react-native-fast-image';
import {commonColor, styles} from '../../themes';
import CText from '../common/CText';
import LeadHead from '../common/LeadHead';
import variables from '../../constans/variables';
import {fToMnNowDate} from '../../utils/formatTime';

const CardNews = ({itm, onPressCard}) => {
  const {User, image_path, name, created_at, Aimag} = itm;

  return (
    <TouchableOpacity onPress={onPressCard} style={[localStyles.container]}>
      <View style={localStyles.imageContainer}>
        <FastImage
          style={localStyles.swiperImageStyle}
          source={{
            uri: `${variables.IMAGEURL}${image_path}`,
            headers: {Authorization: 'someAuthToken'},
            priority: FastImage.priority.normal,
          }}
        />
      </View>
      <View style={[localStyles.itemTextContainer]}>
        <View style={[styles.rowStart, styles.flex]}>
          <CText color={commonColor.gray500} type={'r12'}>
            {fToMnNowDate(created_at)}
          </CText>
          <CText color={commonColor.gray200}> • </CText>
          <CText color={commonColor.gray500} type={'r12'}>
            {Aimag?.aimag_name}
          </CText>
        </View>
        <View style={[styles.pt4]}>
          <CText
            numberOfLines={3}
            fontWeight={'600'}
            lineHeight={20}
            color={commonColor.gray950}
            type={'s14'}>
            {name}
          </CText>
        </View>
        <View style={[styles.flex, styles.pt12, styles.pb16]}>
          <LeadHead user={User} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CardNews;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
    ...styles.pr8,
  },
  swiperImageStyle: {
    height: moderateScale(128),

    borderTopLeftRadius: moderateScale(16),
    borderTopRightRadius: moderateScale(16),
  },
  imageContainer: {
    width: deviceWidth / 2 + moderateScale(85),
  },
  itemTextContainer: {
    ...styles.flex,
    ...styles.ph16,
    ...styles.pt12,
    backgroundColor: commonColor.white,
    width: deviceWidth / 2 + moderateScale(85),
    borderBottomRightRadius: moderateScale(16),
    borderBottomLeftRadius: moderateScale(16),
  },
});
