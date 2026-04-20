import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';
import * as Animatable from 'react-native-animatable';
import {colors, commonColor, styles} from '../themes';
import {deviceWidth, moderateScale} from '../common/constants';
import {Deer, Location_Green} from '../assets/svgs';
import CText from '../components/common/CText';

const WeatherSkeleton = () => {
  const renderWeathers = () => {
    return (
      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingWeahter,
          {
            backgroundColor: commonColor.grayScale1,
          },
        ]}
      />
    );
  };
  return (
    <View style={localStyles.root}>
      <View style={[styles.rowSpaceBetween]}>
        <View style={styles.rowStart}>
          <View style={[styles.pr8]}>
            <Deer />
          </View>
          <CText type={'s12'} color={commonColor.grayScale9}>
            ЦАГ АГААР
          </CText>
        </View>
        <View style={styles.rowEnd}>
          <View style={styles.pr8}>
            <Location_Green />
          </View>
          <Animatable.View
            animation="pulse"
            iterationCount="infinite"
            style={localStyles.aimag}
          />
          <CText
            color={colors.placeHolderColor}
            type={'r2'}
            align={'center'}
            style={styles.ph5}>
            {'\u2B24'}
          </CText>
          <Animatable.View
            animation="pulse"
            iterationCount="infinite"
            style={localStyles.sum}
          />
        </View>
      </View>
      <View style={styles.rowCenter}>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={[
            localStyles.loadingImage,
            {
              backgroundColor: commonColor.grayScale1,
            },
          ]}
        />
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.loadermid}
        />
      </View>
      <>
        <FlatList
          data={[1, 2, 3, 4, 5]}
          renderItem={renderWeathers}
          keyExtractor={(item, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
          horizontal
          style={[localStyles.bottomCotain]}
        />
      </>
    </View>
  );
};

export default WeatherSkeleton;

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
    ...styles.ph16,
  },
  loadingImage: {
    height: moderateScale(60),
    width: moderateScale(60),
    borderRadius: moderateScale(999),
    ...styles.mt10,
    ...styles.selfCenter,
  },
  loadingWeahter: {
    height: deviceWidth / 6 - moderateScale(10),
    width: deviceWidth / 6 - moderateScale(10),
    borderRadius: moderateScale(999),
    ...styles.mt10,
    ...styles.mr15,
    ...styles.selfCenter,
  },
  loaderText: {
    backgroundColor: commonColor.grayScale8,
    height: moderateScale(15),
    width: deviceWidth / 2 - moderateScale(25),
    borderRadius: moderateScale(999),
    marginVertical: moderateScale(10),
  },
  loadingText1: {
    ...styles.mv10,
    height: moderateScale(25),
    backgroundColor: commonColor.grayScale8,
    borderRadius: moderateScale(999),
    width: deviceWidth - moderateScale(100),
  },
  loadingText2: {
    height: moderateScale(14),
    backgroundColor: commonColor.grayScale8,
    borderRadius: 10,
    width: deviceWidth / 3 - moderateScale(50),
  },
  sum: {
    height: moderateScale(14),
    backgroundColor: commonColor.grayScale1,
    borderRadius: 10,
    width: moderateScale(50),
  },
  aimag: {
    height: moderateScale(14),
    backgroundColor: commonColor.grayScale1,
    borderRadius: 10,
    width: moderateScale(50),
  },
  loadermid: {
    backgroundColor: commonColor.grayScale1,
    height: moderateScale(20),
    width: moderateScale(40),
    borderRadius: moderateScale(999),
    ...styles.ml8,
  },
  bottomCotain: {
    ...styles.pb30,
  },
});
