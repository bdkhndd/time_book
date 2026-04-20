import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {styles} from '../../../themes';
import {moderateScale} from '../../../common/constants';
import {useSelector} from 'react-redux';
import CText from '../../common/CText';
import {ClockTour, Market_pin, UcerCircle} from '../../../assets/svgs';
import Spacer from '../../../common/spacer';
import FastImage from 'react-native-fast-image';

const TourList = ({item, index, onPress}) => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        localStyles.container,
        {
          backgroundColor: colors.white,
        },
      ]}>
      <View style={[]}>
        <View
          style={[
            localStyles.taggedStyle,
            {backgroundColor: colors.primary600},
          ]}>
          <CText
            color={colors.white}
            fontWeight={600}
            lineHeight={20}
            align={'center'}
            type={'s14'}>
            Гэр түрээс
          </CText>
        </View>

        <Spacer height={12} />
        <>
          <View style={[localStyles.textContainer]}>
            <View style={[styles.mr8]}>
              <UcerCircle />
            </View>
            <CText color={colors.gray500} fontWeight={400} type={'r12'}>
              Ш. Маралмаа
            </CText>
          </View>
          <Spacer height={4} />
          <View style={[localStyles.textContainer]}>
            <View style={[styles.mr8]}>
              <Market_pin />
            </View>
            <CText color={colors.gray500} fontWeight={400} type={'r12'}>
              Булган аймаг, Сайхан сум
            </CText>
          </View>
          <Spacer height={4} />
          <View style={[localStyles.textContainer]}>
            <View style={[styles.mr8]}>
              <ClockTour />
            </View>
            <CText color={colors.gray500} fontWeight={400} type={'r12'}>
              2025.07.04
            </CText>
          </View>
        </>
      </View>
      <FastImage
        style={localStyles.swiperImageStyle}
        // source={{
        //   uri: require('../../../assets/image/deel.jpeg'),
        //   headers: {Authorization: 'someAuthToken'},
        //   priority: FastImage.priority.normal,
        // }}
        source={require('../../../assets/image/deel.jpeg')}
      />
    </TouchableOpacity>
  );
};

export default TourList;

const localStyles = StyleSheet.create({
  container: {
    ...styles.p16,
    ...styles.rowSpaceBetween,
    borderRadius: moderateScale(16),
  },
  taggedStyle: {
    borderRadius: moderateScale(16),
    ...styles.ph16,
    ...styles.pv2,
  },
  textContainer: {
    ...styles.rowStart,
  },
  swiperImageStyle: {
    height: moderateScale(100),
    width: moderateScale(120),
    borderTopRightRadius: moderateScale(16),
    borderBottomRightRadius: moderateScale(16),
  },
});
