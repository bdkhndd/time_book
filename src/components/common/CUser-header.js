import {StyleSheet, View} from 'react-native';
import React from 'react';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../common/constants';
import {commonColor, styles} from '../../themes';
import CText from './CText';
import {fLogoMain, fToMnNowDate} from '../../utils/formatTime';
import variables from '../../constans/variables';

const CUser = ({
  image,
  name,
  date,
  type = 1,
  profile_photo,
  created_at,
  count,
}) => {
  return (
    <View style={localStyles.container}>
      {type == 1 ? (
        <>
          <FastImage
            style={localStyles.imageStyle}
            source={
              profile_photo
                ? {uri: `${variables.IMAGEURL}${profile_photo}`}
                : fLogoMain()
            }
            resizeMode={FastImage.resizeMode.cover}
          />
          <View style={styles.pl12}>
            {name && (
              <CText lineHeight={20} type={'m14'} color={commonColor.gray700}>
                {name}
              </CText>
            )}
            {created_at && (
              <CText
                fontWeight={'400'}
                type={'r12'}
                color={commonColor.gray500}>
                {fToMnNowDate(created_at)}
              </CText>
            )}
          </View>
        </>
      ) : (
        <>
          <FastImage
            style={localStyles.imageStyle2}
            // source={{
            //   uri: `${variables.APP_BASE_URL}${item?.image}`,
            //   headers: {Authorization: 'someAuthToken'},
            //   priority: FastImage.priority.normal,
            // }}
            source={require('../../assets/image/Image.png')}
            resizeMode={FastImage.resizeMode.cover}
          />
          <View style={styles.pl12}>
            {name && (
              <CText lineHeight={20} type={'m12'} color={commonColor.gray800}>
                {name}
              </CText>
            )}
            {!!count && (
              <CText
                fontWeight={'400'}
                type={'r12'}
                color={commonColor.gray500}>
                12 нийтлэл
              </CText>
            )}
          </View>
        </>
      )}
    </View>
  );
};

export default CUser;

const localStyles = StyleSheet.create({
  container: {
    ...styles.rowStart,
  },
  imageStyle: {
    height: moderateScale(48),
    width: moderateScale(48),
    borderRadius: moderateScale(8),
  },
  imageStyle2: {
    height: moderateScale(40),
    width: moderateScale(40),
    borderRadius: moderateScale(8),
  },
});
