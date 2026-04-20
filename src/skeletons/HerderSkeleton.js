import {StyleSheet, View} from 'react-native';
import React from 'react';
import * as Animatable from 'react-native-animatable';
import {commonColor, styles} from '../themes';
import {deviceWidth, getHeight, moderateScale} from '../common/constants';
import LinearGradient from 'react-native-linear-gradient';

const HerderSkeleton = () => {
  return (
    <View style={localStyles.root}>
      <View style={styles.rowStart}>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.round}
        />
        <View style={localStyles.columnStyle}>
          <Animatable.View
            animation="pulse"
            iterationCount="infinite"
            style={localStyles.rowText}
          />
          <Animatable.View
            animation="pulse"
            iterationCount="infinite"
            style={[localStyles.dateStyle, styles.mt5]}
          />
        </View>
      </View>
      <View style={localStyles.columnStyle1}>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.rowText1}
        />
      </View>
    </View>
  );
};

export default HerderSkeleton;

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
    ...styles.rowSpaceBetween,
    ...styles.ph16,
    height: getHeight(80),
  },
  round: {
    backgroundColor: commonColor.grayScale1,
    height: moderateScale(40),
    width: moderateScale(40),
    borderRadius: moderateScale(999),
    marginVertical: moderateScale(10),
  },
  columnStyle1: {},
  inline: {},
  columnStyle: {
    ...styles.selfCenter,
    ...styles.pl16,
  },
  rowText: {
    backgroundColor: commonColor.grayScale1,
    height: moderateScale(15),
    width: deviceWidth / 2 + moderateScale(10),
    borderRadius: moderateScale(999),
  },
  dateStyle: {
    backgroundColor: commonColor.grayScale1,
    height: moderateScale(15),
    width: deviceWidth / 3 - moderateScale(30),
    borderRadius: moderateScale(999),
  },
  rowText1: {
    backgroundColor: commonColor.grayScale1,
    height: moderateScale(30),
    width: moderateScale(50),
    borderRadius: moderateScale(999),
  },
});
