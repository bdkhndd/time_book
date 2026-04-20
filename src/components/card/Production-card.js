import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {deviceWidth, moderateScale} from '../../common/constants';
import FastImage from 'react-native-fast-image';
import {commonColor, styles} from '../../themes';
import CText from '../common/CText';
import {Book, Clock, Heart} from '../../assets/svgs';

const ProductionCard = ({itm}) => {
  const {image, time, name, location, ownerImage, icon} = itm;
  return (
    <TouchableOpacity style={localStyles.container}>
      <View style={localStyles.imageContainer}>
        <FastImage
          style={localStyles.swiperImageStyle}
          source={image}
          resizeMode={FastImage.resizeMode.cover}
        />
        <TouchableOpacity style={{position: 'absolute', top: 12, right: 12}}>
          <View style={localStyles.date}>
            <Heart />
          </View>
        </TouchableOpacity>
      </View>
      <View style={[localStyles.itemTextContainer]}>
        <View style={[styles.rowStart, styles.flex]}>
          <CText color={commonColor.gray500} type={'m12'}>
            Ангилал
          </CText>
        </View>
        <View style={[styles.pt4, styles.pb8]}>
          <CText
            fontWeight={'600'}
            lineHeight={20}
            color={commonColor.gray950}
            type={'s14'}>
            Старлинк интернэтийн төхөөрөмж
          </CText>
        </View>
        <View style={[styles.flex, styles.pb16]}>
          <CText
            fontWeight={'600'}
            lineHeight={24}
            color={commonColor.gray800}
            type={'s16'}>
            842,000₮
          </CText>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductionCard;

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
    width: deviceWidth / 2 + moderateScale(55),
  },
  itemTextContainer: {
    ...styles.flex,
    ...styles.ph16,
    ...styles.pt12,
    backgroundColor: commonColor.white,
    width: deviceWidth / 2 + moderateScale(55),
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
