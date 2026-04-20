import {StyleSheet, View} from 'react-native';
import React from 'react';
import * as Animatable from 'react-native-animatable';
import {commonColor, styles} from '../themes';
import {deviceWidth, getHeight, moderateScale} from '../common/constants';

const WarningSkeleton = () => {
  return (
    <View style={localStyles.root}>
      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImage,
          {
            backgroundColor: commonColor.grayScale200,
          },
        ]}
      />
      <View style={localStyles.inline}>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.loaderText}
        />

        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.loadingText1}
        />
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.loadingText2}
        />
      </View>
    </View>
  );
};

export default WarningSkeleton;

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
  loadingImage: {
    width: deviceWidth,
    height: getHeight(220),
  },
  loaderText: {
    backgroundColor: commonColor.grayScale1,
    height: moderateScale(20),
    width: deviceWidth / 3,
    borderRadius: moderateScale(999),
    marginVertical: moderateScale(10),
  },
  loadingText1: {
    ...styles.mv10,
    height: moderateScale(25),
    backgroundColor: commonColor.grayScale1,
    borderRadius: moderateScale(999),
    width: deviceWidth - moderateScale(100),
  },
  loadingText2: {
    height: moderateScale(14),
    backgroundColor: commonColor.grayScale1,
    borderRadius: 10,
    width: deviceWidth / 3 - moderateScale(50),
  },
  inline: {
    ...styles.ph16,
    ...styles.pb24,
    position: 'absolute',
    bottom: 0,
  },
});
