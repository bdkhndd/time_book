import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {styles} from '../../themes';
import CText from '../common/CText';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../common/constants';
import {ArrowLeft, Dots} from '../../assets/svgs';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {SlicedName} from '../../utils/shortDate';
import variables from '../../constans/variables';
import {fLogoMain, fToMnNowHour} from '../../utils/formatTime';

export function UserHeaderAppBar({
  onPressHeader,
  onPressBack,
  user_data,
  post_data,
}) {
  const {Aimag, Sum, created_at} = post_data;
  console.log(created_at);

  const colors = useSelector(state => state.theme.theme);
  const navigation = useNavigation();
  const {first_name, last_name, profile_photo} = user_data;

  const goBack = () => navigation.goBack();
  return (
    <View onPress={onPressHeader} style={localStyles.contain}>
      <TouchableOpacity style={[styles.p8]} onPress={onPressBack || goBack}>
        {<ArrowLeft />}
      </TouchableOpacity>
      <TouchableOpacity style={[styles.rowStart, styles.ml5]}>
        <FastImage
          style={localStyles.imageStyle}
          source={
            profile_photo
              ? {
                  uri: `${variables.IMAGEURL}${profile_photo}`,
                  headers: {Authorization: 'someAuthToken'},
                  priority: FastImage.priority.normal,
                }
              : fLogoMain()
          }
        />
        <View style={[styles.ml8]}>
          <CText
            lineHeight={20}
            color={colors.gray950}
            fontWeight={'600'}
            type={'s14'}>
            {SlicedName(first_name, last_name)}
          </CText>
          <View style={[styles.rowStart]}>
            <CText color={colors.gray500} type={'m12'}>
              {fToMnNowHour(created_at)}
            </CText>
            <CText> · </CText>
            <View style={[styles.flexGrow1]}>
              <CText numberOfLines={1} color={colors.gray500} type={'m12'}>
                {`${Aimag?.aimag_name}, ${Sum?.sum_name}`}
              </CText>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const localStyles = StyleSheet.create({
  contain: {
    ...styles.rowSpaceBetween,
  },
  imageStyle: {
    height: moderateScale(48),
    width: moderateScale(48),
    borderRadius: moderateScale(100),
  },
});
