import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {deviceWidth, moderateScale} from '../../common/constants';
import FastImage from 'react-native-fast-image';
import {commonColor, styles} from '../../themes';
import CText from '../common/CText';
import {Book, Clock, Heart} from '../../assets/svgs';
import {formatCurrency, formatDuration} from '../../utils/formatTime';
import variables from '../../constans/variables';

const LessonCard = ({itm, onPressCard}) => {
  const {Lessons, title, image_path, price} = itm;

  const lesson_count = Lessons ? Lessons?.length : 0;
  const lesson_duration = Lessons ? Lessons[0]?.duration : 0;

  return (
    <TouchableOpacity onPress={onPressCard} style={localStyles.container}>
      <View style={localStyles.imageContainer}>
        <FastImage
          style={localStyles.swiperImageStyle}
          source={{
            uri: `${variables.IMAGEURL}${image_path}`,
            headers: {Authorization: 'someAuthToken'},
            priority: FastImage.priority.normal,
          }}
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
          <Book />
          <CText style={styles.ph5} color={commonColor.gray500} type={'r12'}>
            {lesson_count} хичээл
          </CText>
          <Clock />
          <CText style={styles.pl5} color={commonColor.gray500} type={'r12'}>
            {formatDuration(lesson_duration)}
          </CText>
        </View>
        <View style={[styles.pt4]}>
          <CText
            fontWeight={'600'}
            lineHeight={20}
            color={commonColor.gray950}
            type={'s14'}>
            {title}
          </CText>
        </View>
        <View style={[styles.flex, styles.pt12, styles.pb16]}>
          <CText color={commonColor.gray500} type={'r12'}>
            Сургалтын үнэ
          </CText>
          <CText
            fontWeight={'600'}
            lineHeight={24}
            color={commonColor.gray800}
            type={'s16'}>
            {formatCurrency(price)}₮
          </CText>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default LessonCard;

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
