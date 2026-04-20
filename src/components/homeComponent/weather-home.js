import {StyleSheet, View} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {commonColor, styles} from '../../themes';
import {TouchableOpacity} from 'react-native';
import {moderateScale} from '../../common/constants';
import CText from '../common/CText';
import {CloudSun} from '../../assets/svgs';
import {formatDate} from '../../utils/formatTime';

const WeatherHome = ({icon, chevronRight, data, onHandlePress}) => {
  const {
    temperature_night,
    temperature_day,
    sum_name,
    aimag_name,
    date,
    pheno_day,
    pheno_night,
  } = data;

  const convertedDate = formatDate(date);
  return (
    <View style={[localStyles.container, {backgroundColor: commonColor.white}]}>
      <TouchableOpacity onPress={onHandlePress} style={[styles.p16]}>
        <SubHeader
          icon={icon}
          type={'s14'}
          title1={`${aimag_name}, ${sum_name}`}
          title2={`${convertedDate?.weekdayName} гараг`}
          type1={'r12'}
          chevronRight={chevronRight}
        />
      </TouchableOpacity>
      <View
        style={[
          localStyles.weatherContain,
          {
            backgroundColor: commonColor.gray50,
          },
        ]}>
        <View
          style={[
            localStyles.dayStyle,
            {
              backgroundColor: commonColor.white,
              borderColor: commonColor.gray50,
            },
          ]}>
          <CText type={'r12'} color={commonColor.gray700}>
            Өдөр
          </CText>
          <CText color={commonColor.gray950} lineHeight={32} type={'m24'}>
            {temperature_day}°
          </CText>
          <CText color={commonColor.gray400}>{pheno_day}</CText>
          <View
            style={{position: 'absolute', top: 16, right: moderateScale(15)}}>
            <CloudSun />
          </View>
        </View>
        <View
          style={[
            localStyles.nightStyle,
            {
              backgroundColor: commonColor.white,
            },
          ]}>
          <CText type={'r12'} color={commonColor.gray700}>
            Шөнө
          </CText>
          <CText color={commonColor.gray950} lineHeight={32} type={'m24'}>
            {temperature_night}°
          </CText>
          <CText color={commonColor.gray400}>{pheno_night}</CText>
          <View
            style={{position: 'absolute', top: 16, right: moderateScale(15)}}>
            <CloudSun />
          </View>
        </View>
      </View>
    </View>
  );
};

export default WeatherHome;

const localStyles = StyleSheet.create({
  container: {
    borderTopLeftRadius: moderateScale(16),
    borderTopRightRadius: moderateScale(16),
  },
  weatherContain: {
    ...styles.rowSpaceBetween,
    ...styles.pt1,
    ...styles.pb20,
  },
  dayStyle: {
    ...styles.flex,
    ...styles.p16,
    borderRightWidth: 1,
    borderBottomLeftRadius: moderateScale(16),
  },
  nightStyle: {
    ...styles.flex,
    ...styles.p16,
    borderBottomRightRadius: moderateScale(16),
  },
});
