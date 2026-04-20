import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import FastImage from 'react-native-fast-image';
import CText from '../../../common/CText';
import {commonColor, styles} from '../../../../themes';
import {deviceWidth, moderateScale} from '../../../../common/constants';
import Spacer from '../../../../common/spacer';
import {useSelector} from 'react-redux';
import CustomButton from '../../../common/CustomButton';

const OrderCard = ({onPressDetail, onPressCancel, onPressCard, key}) => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <TouchableOpacity
      key={key}
      onPress={onPressCard}
      style={[
        localStyles.container,
        {
          backgroundColor: colors.white,
        },
      ]}>
      <>
        <>
          <CText color={colors.gray800} type={'m12'}>
            12 сарын 10, 2025 - 9:30
          </CText>
        </>
        <Spacer height={16} />
        <View style={[styles.rowStart]}>
          <FastImage
            style={localStyles.imageStyles}
            source={require('../../../../assets/image/gutal.jpeg')}
            resizeMode={FastImage.resizeMode.cover}
          />
          <View style={[styles.pl16, styles.flex]}>
            <View>
              <CText color={colors.gray950} type={'m16'}>
                Байгууллагын нэр
              </CText>
              <Spacer height={8} />
              <CText type={'m14'} color={colors.gray700}>
                Сүхбаатар, Улаанбаатар
              </CText>
            </View>
            <Spacer height={8} />
            <View>
              <CText type={'m14'} color={colors.gray700} numberOfLines={2}>
                Үйлчилгээ: Үс засах, Үс угаах
              </CText>
            </View>
          </View>
        </View>
      </>
      <Spacer height={16} />
      <View style={[styles.rowSpaceBetween]}>
        <CustomButton
          title={'Цуцлах'}
          textColor={colors.primary500}
          width={deviceWidth / 2 - moderateScale(44)}
          backgroundColor={colors.white}
          containerStyle={[localStyles.buttonCancel]}
          type={'s16'}
          fontWeight={'600'}
          onPressButton={onPressCancel}
        />
        <CustomButton
          title={'Дэлгэрэнгүй'}
          textColor={colors.white}
          width={deviceWidth / 2 - moderateScale(44)}
          backgroundColor={colors.primary500}
          containerStyle={[localStyles.buttonDetail]}
          type={'s16'}
          fontWeight={'600'}
          onPressButton={onPressDetail}
        />
      </View>
    </TouchableOpacity>
  );
};

export default OrderCard;

const localStyles = StyleSheet.create({
  container: {
    ...styles.p12,
    borderRadius: moderateScale(10),

    // ✅ Shadow (Figma: 0 4 80, 8%)
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 40, // blur 80 → 40

    elevation: 10, // Android
  },
  imageStyles: {
    width: moderateScale(90),
    height: moderateScale(90),
    borderRadius: moderateScale(10),
  },
  buttonCancel: {
    height: moderateScale(48),
    borderWidth: moderateScale(1),
    borderColor: commonColor.primary500,
    borderRadius: moderateScale(10),
  },
  buttonDetail: {
    height: moderateScale(48),
    borderRadius: moderateScale(10),
  },
});
