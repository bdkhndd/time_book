import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {styles} from '../../themes';
import FastImage from 'react-native-fast-image';
import variables from '../../constans/variables';
import Spacer from '../../common/spacer';
import {IconLesson, IconPrice, IconTime} from '../../assets/svgs';
import {useSelector} from 'react-redux';
import {fLogoMain, formatCurrency} from '../../utils/formatTime';
import {deviceWidth, moderateScale} from '../../common/constants';
import {SlicedName} from '../../utils/shortDate';
import CDivider from '../common/CDivider';

const CourseDetailFirst = ({data}) => {
  const {Teacher, title, description, image_path, price} = data;
  const colors = useSelector(state => state.theme.theme);

  const Meta = (
    <View style={[styles.rowCenter, styles.pv12]}>
      <View style={[styles.flexCenter]}>
        <IconTime />
        <Spacer height={8} />
        <>
          <CText color={colors.gray500} type={'r12'} fontWeight={'400'}>
            Хугацаа
          </CText>
          <CText
            lineHeight={20}
            color={colors.gray800}
            type={'s14'}
            fontWeight={'600'}>
            120 минут
          </CText>
        </>
      </View>
      <View style={[styles.flexCenter]}>
        <IconLesson />
        <Spacer height={8} />
        <>
          <CText color={colors.gray500} type={'r12'} fontWeight={'400'}>
            Хичээл
          </CText>
          <CText
            lineHeight={20}
            color={colors.gray800}
            type={'s14'}
            fontWeight={'600'}>
            12
          </CText>
        </>
      </View>
      <View style={[styles.flexCenter]}>
        <IconPrice />
        <Spacer height={8} />
        <>
          <CText color={colors.gray500} type={'r12'} fontWeight={'400'}>
            Сургалтын үнэ
          </CText>
          <CText
            lineHeight={20}
            color={colors.gray800}
            type={'s14'}
            fontWeight={'600'}>
            {formatCurrency(price)}
          </CText>
        </>
      </View>
    </View>
  );
  return (
    <>
      <FlatList
        style={[styles.ph16, styles.pt16]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.flex}>
            <FastImage
              style={localStyles.imageStyle}
              source={{
                uri: `${variables.IMAGEURL}${image_path}`,
                headers: {Authorization: 'someAuthToken'},
                priority: FastImage.priority.normal,
              }}
            />
            <Spacer height={16} />
            <View style={styles.flex}>
              <CText
                fontWeight={'600'}
                lineHeight={28}
                color={colors.gray950}
                type={'s18'}>
                {title}
              </CText>
            </View>
            <Spacer height={16} />
            <CDivider vertical={false} />
            {Meta}
            <CDivider vertical={false} />
            <Spacer height={16} />
            <>
              <CText color={colors.gray800} lineHeight={20} type={'r14'}>
                Хичээлийн тухай
              </CText>
              <Spacer height={8} />
              <CText
                color={colors.gray700}
                fontWeight={'400'}
                lineHeight={20}
                type={'r14'}>
                {description}
              </CText>
            </>
            <Spacer height={16} />
            <View
              style={[localStyles.OrgStyles, {borderColor: colors.gray100}]}>
              <FastImage
                style={localStyles.logo}
                source={
                  Teacher?.profile_photo
                    ? {
                        uri: `${variables.IMAGEURL}${Teacher.profile_photo}`,
                        headers: {Authorization: 'someAuthToken'},
                        priority: FastImage.priority.normal,
                      }
                    : fLogoMain()
                }
                resizeMode={FastImage.resizeMode.cover}
              />
              <View style={[styles.ml10]}>
                <CText
                  numberOfLines={2}
                  fontWeight={'400'}
                  color={colors.gray500}
                  type={'r12'}>
                  Сургагч багш
                </CText>
                <CText
                  numberOfLines={2}
                  fontWeight={'600'}
                  lineHeight={20}
                  color={colors.gray800}
                  type={'s14'}>
                  {SlicedName(Teacher?.first_name, Teacher?.last_name)}
                </CText>
              </View>
            </View>
            <Spacer height={30} />
          </View>
        }
      />
    </>
  );
};

export default CourseDetailFirst;

const localStyles = StyleSheet.create({
  imageStyle: {
    height: moderateScale(200),
    width: deviceWidth - moderateScale(32),
    borderRadius: moderateScale(16),
  },
  logo: {
    height: moderateScale(40),
    width: moderateScale(40),
  },
  OrgStyles: {
    borderWidth: moderateScale(1),
    borderRadius: moderateScale(12),
    ...styles.ph16,
    ...styles.pv12,
    ...styles.rowStart,
  },
});
