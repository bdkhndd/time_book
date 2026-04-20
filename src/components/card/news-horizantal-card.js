import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {styles} from '../../themes';
import FastImage from 'react-native-fast-image';
import {deviceWidth, moderateScale} from '../../common/constants';
import {useSelector} from 'react-redux';
import CText from '../common/CText';
import variables from '../../constans/variables';
import {fToMnNowDate} from '../../utils/formatTime';
import Spacer from '../../common/spacer';

const NewsHorizantalCard = ({onPressCard, itm}) => {
  const {id, name, Aimag, image_path, created_at, description} = itm;
  const colors = useSelector(state => state.theme.theme);

  return (
    <TouchableOpacity
      key={id}
      onPress={onPressCard}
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
        <CText
          numberOfLines={2}
          fontWeight={'600'}
          lineHeight={20}
          color={colors.gray950}
          type={'s14'}>
          {name}
        </CText>
        <Spacer height={4} />
        <CText fontWeight={'400'} color={colors.gray500} type={'r12'}>
          {fToMnNowDate(created_at)}
          <CText
            style={[styles.ml5]}
            fontWeight={'400'}
            color={colors.gray200}
            type={'r12'}>
            {' '}
            •{' '}
          </CText>
          {`${Aimag?.aimag_name} ${
            Aimag?.aimag_name != 'Улаанбаатар' ? 'аймаг' : ''
          }`}
        </CText>
      </View>
    </TouchableOpacity>
  );
};

export default NewsHorizantalCard;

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
