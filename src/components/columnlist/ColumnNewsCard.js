import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {moderateScale} from '../../common/constants';
import {commonColor, styles} from '../../themes';
import CText from '../common/CText';
import moment from 'moment';
import variables from '../../constans/variables';
import FastImage from 'react-native-fast-image';

const ColumnNewsCard = ({onPressDetail, item, index}) => {
  const formattedDate = moment(item?.created_at).format('YYYY.MM.DD');
  return (
    <TouchableOpacity
      key={index}
      onPress={() => onPressDetail(item)}
      style={[localStyles.imagesContainer]}>
      <FastImage
        style={localStyles.images}
        source={{
          uri: `${variables.IMAGEURL}${item?.image_path}`,
          headers: {Authorization: 'someAuthToken'},
          priority: FastImage.priority.normal,
        }}
        resizeMode={FastImage.resizeMode.cover}
      />
      <CText
        color={commonColor.grayScale9}
        type={'m14'}
        style={localStyles.text}
        numberOfLines={2}>
        {item?.subject}
      </CText>
      <CText
        type={'r12'}
        color={commonColor.grayScale500}
        style={{marginTop: moderateScale(8)}}>
        {formattedDate}
      </CText>
    </TouchableOpacity>
  );
};

export default ColumnNewsCard;

const localStyles = StyleSheet.create({
  imagesContainer: {
    width: moderateScale(270),
    ...styles.mr10,
  },
  images: {
    width: moderateScale(270),
    height: moderateScale(150),
    borderRadius: moderateScale(8),
  },
  text: {
    marginRight: moderateScale(26),
    marginTop: moderateScale(12),
  },
});
