import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import FastImage from 'react-native-fast-image';
import {useSelector} from 'react-redux';
import variables from '../../constans/variables';
import CText from '../common/CText';
import {commonColor, styles} from '../../themes';
import Spacer from '../../common/spacer';
import {formatDuration, fToMnNowDate} from '../../utils/formatTime';
import {deviceWidth, moderateScale} from '../../common/constants';
import {Book, Clock} from '../../assets/svgs';

const CourseHorizantal = ({onPress, item}) => {
  console.log(item);

  const {id, price, image_path, Lessons, title} = item;
  const colors = useSelector(state => state.theme.theme);
  const lesson_count = Lessons ? Lessons?.length : 0;
  const lesson_duration = Lessons ? Lessons[0]?.duration : 0;
  return (
    <TouchableOpacity
      key={id}
      onPress={onPress}
      style={[localStyles.card, {backgroundColor: colors.white}]}>
      <FastImage
        style={localStyles.imageStyle}
        source={{
          uri: `${variables.IMAGEURL}${image_path}`,
          headers: {Authorization: 'someAuthToken'},
        }}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={[styles.justifyCenter, styles.flex, styles.pl10]}>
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
        <CText
          numberOfLines={2}
          fontWeight={'600'}
          lineHeight={20}
          color={colors.gray950}
          type={'s14'}>
          {title}
        </CText>
        <Spacer height={4} />
        <CText
          fontWeight={'600'}
          color={colors.gray800}
          type={'s14'}
          lineHeight={20}>
          {price}₮
        </CText>
      </View>
    </TouchableOpacity>
  );
};

export default CourseHorizantal;

const localStyles = StyleSheet.create({
  card: {
    ...styles.flexRow,
    ...styles.p12,
    ...styles.mb10,
    borderRadius: moderateScale(8),
    shadowColor: 'rgba(105, 121, 142, 0.04)',
    shadowOffset: {width: 0, height: 1}, // X: 0px, Y: 1px
    shadowOpacity: 1, // Full opacity for the shadow
    shadowRadius: 2, // Blur: 2px
    elevation: 2,
    width: deviceWidth - moderateScale(32),
  },
  imageStyle: {
    height: moderateScale(80),
    width: moderateScale(80),
    borderRadius: moderateScale(8),
  },
});
