import {StyleSheet, Image, ActivityIndicator} from 'react-native';
import React from 'react';
import {deviceWidth, moderateScale} from '../../common/constants';
import {commonColor} from '../../themes';
import {useBoolean} from '../../hook/useBoolean';
import variables from '../../constans/variables';

const CImage = ({index, imageStyle, url, image}) => {
  const imageLoad = useBoolean(true);

  return (
    <>
      <Image
        key={index}
        resizeMode="cover"
        style={[localStyles.image, imageStyle && imageStyle]}
        onLoad={() => imageLoad.onFalse()}
        onLoadStart={() => imageLoad.onTrue()}
        source={{uri: `${variables.IMAGEURL}${image}`}}
      />

      {imageLoad.value && (
        <ActivityIndicator
          size="large"
          style={localStyles.loader}
          color={commonColor.grayScale400}
        />
      )}
    </>
  );
};

export default CImage;

const localStyles = StyleSheet.create({
  image: {
    width: deviceWidth,
    height: moderateScale(260),
    minHeight: moderateScale(260),
    maxHeight: moderateScale(300),
  },
  loader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)', // Optional: You can set a background color for the loader
  },
});
