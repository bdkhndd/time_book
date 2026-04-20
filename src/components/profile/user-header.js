import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {styles} from '../../themes';
import CText from '../common/CText';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../common/constants';
import {ChevronDown, Dots} from '../../assets/svgs';
import {useSelector} from 'react-redux';
import {fLogoMain, fToMnNow} from '../../utils/formatTime';
import variables from '../../constans/variables';
import {SlicedName} from '../../utils/shortDate';
import {useGetAuthInfo} from '../../api/user';

export function UserHeader({
  onPressHeader,
  user,
  created_at,
  aimag_name,
  sum_name,
  dots = true,
}) {
  const colors = useSelector(state => state.theme.theme);
  const {first_name, last_name, profile_photo} = user;

  return (
    <View style={localStyles.contain}>
      <TouchableOpacity onPress={onPressHeader} style={[styles.rowStart]}>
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
          resizeMode={FastImage.resizeMode.cover}
        />
        <View style={[styles.ml8]}>
          <CText
            lineHeight={20}
            color={colors.gray950}
            fontWeight={'600'}
            type={'s14'}>
            {SlicedName(first_name, last_name)}
          </CText>
          {aimag_name && sum_name && (
            <View style={[styles.rowStart]}>
              <CText color={colors.gray500} type={'m12'}>
                {fToMnNow(created_at)}
              </CText>
              <CText> · </CText>
              <CText color={colors.gray500} type={'m12'}>
                {`${aimag_name}, ${sum_name}`}
              </CText>
            </View>
          )}
        </View>
      </TouchableOpacity>
      {dots && (
        <TouchableOpacity style={[styles.p10]}>
          <Dots />
        </TouchableOpacity>
      )}
    </View>
  );
}
export function UserHeaderOnPost({onPressHeader}) {
  const {auth, authError, authLoading} = useGetAuthInfo();

  console.log(auth);

  const SlicedName = auth => {
    const {first_name, last_name} = auth;
    if (first_name && last_name) {
      let initial = last_name.charAt(0).toUpperCase();
      let firstName = first_name.charAt(0).toUpperCase() + first_name.slice(1);
      let formattedName = `${initial}.${firstName}`;
      return formattedName;
    }
    return '';
  };
  const colors = useSelector(state => state.theme.theme);

  return (
    <View onPress={onPressHeader} style={localStyles.contain}>
      <View style={[styles.rowStart]}>
        <FastImage
          style={localStyles.imageStyle}
          resizeMode={FastImage.resizeMode.cover}
          source={
            auth?.profile_photo
              ? {
                  uri: `${variables.IMAGEURL}${auth.profile_photo}`,
                  headers: {Authorization: 'someAuthToken'},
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
            {SlicedName(auth)}
          </CText>
          <TouchableOpacity
            style={[localStyles.public, {backgroundColor: colors.white}]}>
            <CText style={[styles.ph12]} color={colors.gray500} type={'m12'}>
              Олон нийтэд
            </CText>
            <ChevronDown />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  contain: {
    ...styles.rowSpaceBetween,
    ...styles.ph16,
    ...styles.pv12,
  },
  imageStyle: {
    height: moderateScale(48),
    width: moderateScale(48),
    borderRadius: moderateScale(999),
  },
  public: {
    ...styles.rowStart,
    ...styles.pv4,
    ...styles.pr8,
    ...styles.mt5,
    borderRadius: moderateScale(999),
  },
});
