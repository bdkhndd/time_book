import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../common/constants';
import {styles} from '../../themes';
import CText from '../common/CText';
import {Dots, WeatherImage} from '../../assets/svgs';
import {useSelector} from 'react-redux';
import {CButtonCommon} from '../common/CButton';
import {SliceNameText} from '../../utils/shortDate';

const NotificationCard = ({itm, index, onPressDots}) => {
  const {time, surname, name, desc, image, type} = itm;
  const colors = useSelector(state => state.theme.theme);

  return (
    <TouchableOpacity
      key={index}
      style={[
        localStyles.container,
        {borderColor: colors.gray100, backgroundColor: colors.white},
      ]}>
      <View style={[localStyles.imagesTextCotainer]}>
        {image === null ? (
          SliceNameText(surname, name)
        ) : type != 1 ? (
          <FastImage
            style={localStyles.imageStyle}
            source={image}
            resizeMode={FastImage.resizeMode.cover}
          />
        ) : (
          <WeatherImage width={moderateScale(48)} height={moderateScale(48)} />
        )}
        <View style={[styles.flex, styles.ml8]}>
          <CText lineHeight={20} color={colors.gray950} type={'m14'}>
            {name}{' '}
            <CText
              fontWeight={'400'}
              numberOfLines={3}
              color={colors.gray600}
              lineHeight={20}
              type={'r14'}
              style={localStyles.textStyle}>
              {desc}
            </CText>
          </CText>
          <CText color={colors.gray500} lineHeight={20} type={'m12'}>
            {time}{' '}
            <CText fontWeight={'400'} color={colors.gray500} type={'r12'}>
              мин өмнө
            </CText>
          </CText>
          {type == 3 ? (
            <View style={[localStyles.buttons]}>
              <CButtonCommon
                lineHeight={20}
                fontWeight={'600'}
                type={'s14'}
                width={'49%'}
                height={36}
                title={'Зөвшөөрөх'}
                bgColor={colors.green500}
              />
              <CButtonCommon
                lineHeight={20}
                fontWeight={'600'}
                type={'s14'}
                width={'49%'}
                height={36}
                title={'Татгалзах'}
              />
            </View>
          ) : null}
        </View>
      </View>
      <TouchableOpacity onPress={() => onPressDots(itm)} style={styles.p10}>
        <Dots width={20} height={20} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default NotificationCard;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
    ...styles.rowSpaceBetween,
    ...styles.pv12,
    ...styles.pl16,
    ...styles.pr8,
    borderBottomWidth: moderateScale(1),
  },
  imageStyle: {
    height: moderateScale(48),
    width: moderateScale(48),
    borderRadius: moderateScale(999),
  },
  textStyle: {
    flexShrink: 1,
  },
  imagesTextCotainer: {
    ...styles.flex,
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  buttons: {
    ...styles.flex,
    ...styles.rowSpaceBetween,
    paddingTop: moderateScale(8),
  },
});
