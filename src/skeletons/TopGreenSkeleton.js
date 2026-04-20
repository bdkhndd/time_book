import {StyleSheet, View} from 'react-native';
import React from 'react';
import * as Animatable from 'react-native-animatable';
import {commonColor, styles} from '../themes';
import {deviceWidth, getHeight, moderateScale} from '../common/constants';
import LinearGradient from 'react-native-linear-gradient';

const TopGreenSkeleton = () => {
  return (
    <View style={localStyles.root}>
      <LinearGradient
        colors={['rgba(2, 151, 74, 1)', 'rgba(0, 180, 86, 1)']} // Adjust the gradient colors and opacity as needed
        style={StyleSheet.absoluteFillObject}
      />

      <View style={localStyles.inline}>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.round}
        />
      </View>
      <View style={localStyles.columnStyle}>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.rowText}
        />
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.dateStyle}
        />
      </View>
    </View>
  );
};

export default TopGreenSkeleton;

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
    ...styles.rowStart,
    height: getHeight(100),
  },
  round: {
    backgroundColor: commonColor.grayScale1,
    height: moderateScale(40),
    width: moderateScale(40),
    borderRadius: moderateScale(999),
    marginVertical: moderateScale(10),
  },

  inline: {
    ...styles.ph16,
    ...styles.pb24,
  },
  columnStyle: {},
  rowText: {
    backgroundColor: commonColor.grayScale1,
    height: moderateScale(20),
    width: deviceWidth / 2 + moderateScale(50),
    borderRadius: moderateScale(999),
  },
  dateStyle: {
    backgroundColor: commonColor.grayScale1,
    height: moderateScale(15),
    width: deviceWidth / 3 - moderateScale(30),
    borderRadius: moderateScale(999),
    marginVertical: moderateScale(10),
  },
});
