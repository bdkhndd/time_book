import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {deviceWidth, moderateScale} from '../../common/constants';
import FastImage from 'react-native-fast-image';
import {commonColor, styles} from '../../themes';
import CText from '../common/CText';
import {Pin} from '../../assets/svgs';
import {fToDay, fToMonth} from '../../utils/formatTime';
import EventHead from '../common/eventHead';
import variables from '../../constans/variables';

const EventCard = ({itm, onPressEvent}) => {
  const {
    image,
    time,
    name,
    location,
    ownerImage,
    icon,
    organizer_name,
    event_name,
    Aimag,
    Sum,
    start_date,
    end_date,
    media_gallery,
  } = itm;
  return (
    <TouchableOpacity onPress={onPressEvent} style={localStyles.container}>
      <View style={localStyles.imageContainer}>
        <FastImage
          style={localStyles.swiperImageStyle}
          source={{
            uri: `${variables.IMAGEURL11}${media_gallery[0]}`,
            headers: {Authorization: 'someAuthToken'},
            priority: FastImage.priority.normal,
          }}
          resizeMode={FastImage.resizeMode.cover}
        />
        <View style={{position: 'absolute', top: 16, left: 16}}>
          <View style={localStyles.date}>
            <CText
              lineHeight={24}
              type={'B16'}
              fontWeight={'700'}
              color={commonColor.white}>
              {fToMonth(start_date)}
            </CText>
          </View>
          <View style={localStyles.dateBttm}>
            <CText
              lineHeight={24}
              type={'B16'}
              fontWeight={'700'}
              color={commonColor.white}>
              {fToDay(start_date)}
            </CText>
          </View>
        </View>
      </View>
      <View style={[localStyles.itemTextContainer]}>
        <View style={[styles.rowStart, styles.flex]}>
          <Pin />
          <CText style={styles.pl5} color={commonColor.gray500} type={'r12'}>
            {Aimag?.aimag_name}, {Sum?.sum_name}
          </CText>
        </View>
        <View style={[styles.pt4]}>
          <CText
            fontWeight={'600'}
            lineHeight={20}
            color={commonColor.gray950}
            type={'s14'}>
            {event_name}
          </CText>
        </View>
        <View style={[styles.flex, styles.pt12, styles.pb16]}>
          <EventHead name={organizer_name} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default EventCard;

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
  date: {
    ...styles.ph10,
    ...styles.pv5,
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
    borderTopRightRadius: moderateScale(8),
    borderTopLeftRadius: moderateScale(8),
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
