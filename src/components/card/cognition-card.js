import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {deviceWidth, moderateScale} from '../../common/constants';
import FastImage from 'react-native-fast-image';
import {commonColor, styles} from '../../themes';
import CText from '../common/CText';
import CUser from '../common/CUser-header';
import variables from '../../constans/variables';
import {fToMnNowDate} from '../../utils/formatTime';

const CognitionCard = ({itm, onPress}) => {
  const {image_path, title, name, author_name, Category, created_at} = itm;
  return (
    <TouchableOpacity onPress={onPress} style={localStyles.container}>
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
          <CText color={commonColor.gray500} type={'m12'}>
            {fToMnNowDate(created_at)}
          </CText>
          <CText color={commonColor.gray200} type={'r12'}>
            {' '}
            •{' '}
          </CText>
          <CText color={commonColor.gray500} type={'m12'}>
            {Category?.directory_name}
          </CText>
        </View>
        <View style={[styles.pt4]}>
          <CText
            fontWeight={'600'}
            numberOfLines={2}
            lineHeight={20}
            color={commonColor.gray950}
            type={'s14'}>
            {title}
          </CText>
        </View>
        <View style={styles.pv12}>
          <CUser name={author_name} type={2} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CognitionCard;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
    ...styles.pr8,
  },
  swiperImageStyle: {
    height: moderateScale(160),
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
  date: {
    ...styles.p8,
    backgroundColor: commonColor.white,
    borderRadius: moderateScale(100),
  },
  dateBttm: {
    ...styles.ph10,
    ...styles.mt2,
    ...styles.pv5,
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
    borderBottomRightRadius: moderateScale(8),
    borderBottomLeftRadius: moderateScale(8),
  },
});
