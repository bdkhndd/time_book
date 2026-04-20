import {StyleSheet, View} from 'react-native';
import React from 'react';
import * as Animatable from 'react-native-animatable';
import {commonColor, styles} from '../themes';
import {deviceWidth, getHeight, moderateScale} from '../common/constants';

const NearestSkeleton = () => {
  return (
    <View style={localStyles.root}>
      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImage,
          {
            backgroundColor: commonColor.grayScale8,
          },
        ]}
      />
      <>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.loaderText}
        />

        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.loadingText2}
        />
      </>
    </View>
  );
};

export default NearestSkeleton;

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
    ...styles.mr10,
  },
  loadingImage: {
    height: moderateScale(150),
    width: deviceWidth / 2 - moderateScale(25),
    borderRadius: moderateScale(8),
    ...styles.mt10,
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
});
