import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';
import {commonColor, styles} from '../../themes';
import CText from '../common/CText';
import {Sun_line} from '../../assets/svgs';
import {moderateScale} from '../../common/constants';
import {sToDay, sWeather} from '../../utils/shortDate';

const Weather = ({weather}) => {
  // const CenterSVG = sWeather(weather[0]?.pheno_day);

  const renderNews = ({item, index}) => {
    const {temperature_day, temperature_night, date, pheno_day} = item;
    const formattedDate = sToDay(date);
    const svgIcons = sWeather(pheno_day);

    return (
      <View
        key={index}
        style={[styles.flexCenter, {marginRight: moderateScale(27)}]}>
        <CText>{formattedDate}</CText>
        <View style={localStyles.items}>{svgIcons}</View>
        <View>
          <CText color={commonColor.grayScale9} type={'m14'}>
            {temperature_day}°c
          </CText>
          <CText color={commonColor.grayScale500} type={'m12'}>
            {temperature_night}°c
          </CText>
        </View>
      </View>
    );
  };
  return (
    <View style={localStyles.container}>
      <View style={[localStyles.top]}>
        <View style={[localStyles.header]}>
          <Sun_line />
          {/* {CenterSVG} */}
        </View>
        <View style={[styles.selfCenter]}>
          <CText color={commonColor.grayScale9} type={'S24'} style={[]}>
            {weather[0]?.temperature_day}°c
          </CText>
          <CText type={'r12'}> {weather[0]?.pheno_day}</CText>
        </View>
      </View>
      <FlatList
        data={weather}
        renderItem={renderNews}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        horizontal
        style={[styles.ph16, styles.pv25]}
      />
    </View>
  );
};

export default Weather;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
  },
  header: {
    ...styles.p16,
    ...styles.rowCenter,
    ...styles.mr15,
    backgroundColor: commonColor.green,
    borderRadius: moderateScale(999),
  },
  top: {
    ...styles.flexCenter,
    ...styles.rowCenter,
    ...styles.pb24,
    ...styles.mh16,
  },
  items: {
    backgroundColor: commonColor.grayScale1,
    ...styles.p12,
    borderRadius: moderateScale(999),
    marginHorizontal: moderateScale(1),
    marginVertical: moderateScale(4),
  },
});
