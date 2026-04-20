import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {styles} from '../../themes';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../common/constants';
import {Pin} from '../../assets/svgs';
import {useSelector} from 'react-redux';
import CText from '../common/CText';
import variables from '../../constans/variables';

const EventHorizantalCard = ({onPressCard, event}) => {
  const colors = useSelector(state => state.theme.theme);

  const {Aimag, Sum, event_name, media_gallery} = event;

  return (
    <TouchableOpacity
      onPress={onPressCard}
      style={[localStyles.card, {backgroundColor: colors.white}]}>
      <View
        style={[
          {backgroundColor: colors.gray50, borderRadius: moderateScale(16)},
        ]}>
        <FastImage
          style={localStyles.imageStyle}
          source={{
            uri: `${variables.IMAGEURL11}${media_gallery[0]}`,
            headers: {Authorization: 'someAuthToken'},
            priority: FastImage.priority.normal,
          }}
          resizeMode={FastImage.resizeMode.cover}
        />
      </View>
      <View style={[styles.justifyBetween, styles.flex, styles.ml10]}>
        <View style={[styles.rowStart]}>
          <Pin />
          <CText
            style={[styles.ml5]}
            fontWeight={'400'}
            color={colors.gray500}
            type={'r12'}>
            Өмнөговь аймаг, Номгон сум
          </CText>
        </View>
        <CText
          fontWeight={'600'}
          lineHeight={20}
          color={colors.gray950}
          type={'s14'}>
          {event_name}
        </CText>
        <CText fontWeight={'400'} color={colors.gray500} type={'r12'}>
          2024.12.04 14:00 - 20:00
        </CText>
      </View>
    </TouchableOpacity>
  );
};

export default EventHorizantalCard;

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
  },
  imageStyle: {
    height: moderateScale(80),
    width: moderateScale(80),
    borderRadius: moderateScale(16),
  },
});
