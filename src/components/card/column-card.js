import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {commonColor, styles} from '../../themes';
import {deviceWidth, moderateScale} from '../../common/constants';
import {formatNumberPrice, formatpercent} from '../../utils/formatTime';
import {ArrowGreenUp, ArrowRedDown} from '../../assets/svgs';
import {useSelector} from 'react-redux';

const ColumnCard = ({itm, index}) => {
  const colors = useSelector(state => state.theme.theme);
  const {prod_name, protsent, avg_price, before_avg_price} = itm;

  return (
    <TouchableOpacity
      key={index}
      style={[localStyles.itemStyle, {backgroundColor: commonColor.white}]}>
      <View
        style={[
          localStyles.contain,
          {
            backgroundColor:
              formatpercent(avg_price, before_avg_price) == true
                ? colors?.gray50
                : colors?.red50,
          },
        ]}>
        {formatpercent(avg_price, before_avg_price) == true ? (
          <ArrowGreenUp />
        ) : (
          <ArrowRedDown />
        )}
        <CText
          fontWeight={'600'}
          type={'s12'}
          style={[styles.pv2, styles.pl4]}
          color={
            formatpercent(avg_price, before_avg_price) == true
              ? colors.green500
              : colors.red500
          }>
          {protsent}%
        </CText>
      </View>
      <View
        style={[
          {
            height: moderateScale(65),
            width: moderateScale(88),
          },
          styles.mv10,
        ]}>
        <CText
          color={commonColor.gray800}
          numberOfLines={3}
          align={'start'}
          type={'m14'}>
          {prod_name}
        </CText>
      </View>
      <CText
        color={colors?.gray500}
        numberOfLines={2}
        lineHeight={20}
        fontWeight={'600'}
        align={'start'}
        type={'m14'}>
        {formatNumberPrice(avg_price)}₮
      </CText>
    </TouchableOpacity>
  );
};

export default ColumnCard;

const localStyles = StyleSheet.create({
  itemStyle: {
    ...styles.pv20,
    ...styles.ph16,
    ...styles.mr8,
    borderRadius: moderateScale(12),
    width: deviceWidth / 3 - moderateScale(10),
    height: moderateScale(165),
  },
  contain: {
    ...styles.ph10,
    borderRadius: moderateScale(999),
    ...styles.rowStart,
    ...styles.flex,
  },
});
