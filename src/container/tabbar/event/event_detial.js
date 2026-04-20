import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {useSelector} from 'react-redux';
import {styles} from '../../../themes';
import {CHeader} from '../../../components/common/CHeader';
import CText from '../../../components/common/CText';
import FastImage from 'react-native-fast-image';
import {deviceWidth, moderateScale} from '../../../common/constants';
import Spacer from '../../../common/spacer';
import {Icon1, Icon2, Phone01} from '../../../assets/svgs';
import {CButtonCommon} from '../../../components/common/CButton';
import variables from '../../../constans/variables';
import {fToMnNowDate} from '../../../utils/formatTime';

const EventDetail = ({route, navigation}) => {
  const {
    discount_amount,
    event_name,
    media_gallery,
    description,
    Aimag,
    Sum,
    start_date,
    end_date,
  } = route?.params;
  console.log(route?.params);

  const colors = useSelector(state => state.theme.theme);

  const renderBody = (
    <FlatList
      style={[styles.ph16, styles.pt16]}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={styles.flex}>
          <FastImage
            style={localStyles.imageStyle}
            source={{
              uri: `${variables.IMAGEURL11}${media_gallery[0]}`,
              headers: {Authorization: 'someAuthToken'},
              priority: FastImage.priority.normal,
            }}
            resizeMode={FastImage.resizeMode.cover}
          />
          <Spacer height={16} />
          <View style={styles.flex}>
            <CText
              fontWeight={'600'}
              lineHeight={28}
              color={colors.gray950}
              type={'s18'}>
              {event_name}
            </CText>
          </View>
          <Spacer height={16} />

          <>
            <View
              style={[
                localStyles.eventMetaContainer,
                {
                  borderColor: colors.gray100,
                },
              ]}>
              <Icon1 />
              <View style={[styles.ml10]}>
                <CText type={'r12'} fontWeight={'400'} color={colors.gray500}>
                  Хэзээ болох
                </CText>
                <CText
                  lineHeight={20}
                  type={'m14'}
                  fontWeight={'500'}
                  color={colors.gray800}>
                  {fToMnNowDate(start_date)} - {fToMnNowDate(end_date)}
                </CText>
              </View>
            </View>
            <Spacer height={12} />
            <View
              style={[
                localStyles.eventMetaContainer,
                {
                  borderColor: colors.gray100,
                },
              ]}>
              <Icon2 />
              <View style={[styles.ml10]}>
                <CText type={'r12'} fontWeight={'400'} color={colors.gray500}>
                  Байршил
                </CText>
                <CText
                  lineHeight={20}
                  type={'m14'}
                  fontWeight={'500'}
                  color={colors.gray800}>
                  {Aimag?.aimag_name}, {Sum?.sum_name}
                </CText>
              </View>
            </View>
          </>
          <Spacer height={16} />
          <>
            <CText color={colors.gray800} lineHeight={20} type={'r14'}>
              Дэлгэрэнгүй мэдээлэл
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
          <View style={[localStyles.OrgStyles, {borderColor: colors.gray100}]}>
            <FastImage
              style={localStyles.logo}
              // source={{
              //   uri: `${variables.APP_BASE_URL}${item?.image}`,
              //   headers: {Authorization: 'someAuthToken'},
              //   priority: FastImage.priority.normal,
              // }}
              source={require('../../../assets/image/Org1.png')}
              resizeMode={FastImage.resizeMode.cover}
            />
            <View style={[styles.ml10]}>
              <CText color={colors.gray500} type={'r12'}>
                Зохион байгуулагч
              </CText>
              <CText
                fontWeight={'600'}
                lineHeight={20}
                color={colors.gray800}
                type={'s14'}>
                Монголын малчдын нэгдсэн холбоо
              </CText>
            </View>
          </View>
          <Spacer height={30} />
        </View>
      }
    />
  );

  return (
    <CSafeAreaView style={[localStyles.root, {backgroundColor: colors.gray50}]}>
      <CHeader total={'Дэлгэрэнгүй'} />
      {renderBody}
      <View
        style={[
          styles.p16,
          {
            borderTopWidth: moderateScale(1),
            borderColor: colors.gray100,
          },
        ]}>
        <CButtonCommon
          frontIcon={<Phone01 />}
          bgColor={colors.primary700}
          title={'7788-4422'}
          style={[styles.ml10]}
          type={'s16'}
          lineHeight={24}
          fontWeight={'600'}
        />
      </View>
    </CSafeAreaView>
  );
};

export default EventDetail;

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
  imageStyle: {
    height: moderateScale(200),
    width: deviceWidth - moderateScale(32),
    borderRadius: moderateScale(16),
  },
  eventMetaContainer: {
    ...styles.rowStart,
    ...styles.pb12,
    borderBottomWidth: moderateScale(1),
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
