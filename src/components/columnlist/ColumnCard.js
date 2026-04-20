import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {deviceWidth, moderateScale} from '../../common/constants';
import {commonColor, styles} from '../../themes';
import {Distance_fill} from '../../assets/svgs';
import FastImage from 'react-native-fast-image';
import variables from '../../constans/variables';

const ColumnCard = ({onPress, specialPlace}) => {
  const {mashrut_description, mashrut_image, mashrut_name, mashrut_distance} =
    specialPlace;
  return (
    <TouchableOpacity
      onPress={() => onPress(specialPlace)}
      style={styles.flexRow}>
      <FastImage
        style={localStyles.images}
        source={{
          uri: `${variables.IMAGEURL}${mashrut_image[0]}`,
          headers: {Authorization: 'someAuthToken'},
          priority: FastImage.priority.normal,
        }}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={[styles.selfStart, styles.pl16, styles.flex]}>
        <View style={[styles.rowStart, styles.pb10]}>
          <Distance_fill />
          <CText
            style={styles.pl4}
            color={commonColor.grayScale500}
            type={'r12'}>
            {mashrut_distance} км зайтай
          </CText>
        </View>
        <CText
          style={[styles.pb10]}
          color={commonColor.grayScale9}
          type={'m14'}>
          {mashrut_name}
        </CText>
        <CText numberOfLines={2} color={commonColor.grayScale7} type={'r12'}>
          {mashrut_description}
        </CText>
      </View>
    </TouchableOpacity>
  );
};

export default ColumnCard;

const localStyles = StyleSheet.create({
  images: {
    width: deviceWidth / 3 - moderateScale(16),
    height: deviceWidth / 3 - moderateScale(16),
    borderRadius: moderateScale(8),
  },
});
