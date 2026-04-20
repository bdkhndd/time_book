// Library import
import React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import ActionSheet from 'react-native-actions-sheet';

// Local import
import {styles} from '../../themes';
import CText from '../common/CText';
import {moderateScale} from '../../common/constants';
import FastImage from 'react-native-fast-image';
import {SliceNameText, SliceNameText1} from '../../utils/shortDate';
import {BellMinus, BellOff, WeatherImage} from '../../assets/svgs';

const NotificationModal = ({SheetRef, item}) => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <ActionSheet
      ref={SheetRef}
      gestureEnabled={true}
      indicatorStyle={{
        backgroundColor: colors.dark ? colors.dark3 : colors.gray100,
        ...styles.actionSheetIndicator,
      }}
      containerStyle={[
        {
          borderTopLeftRadius: 24, // Set your desired top-left border radius
          borderTopRightRadius: 24, // Ensure the top-right radius is 0 if needed
        },
        localStyles.actionSheetContainer,
        {backgroundColor: colors.white},
      ]}>
      <View
        style={[
          styles.p16,
          {borderBottomWidth: moderateScale(1), borderColor: colors.gray100},
        ]}>
        <View style={styles.center}>
          {item?.image === null ? (
            SliceNameText(item?.surname, item?.name, 72, 72)
          ) : item?.type != 1 ? (
            <FastImage
              style={localStyles.imageStyle}
              source={item?.image}
              resizeMode={FastImage.resizeMode.cover}
            />
          ) : (
            <WeatherImage
              width={moderateScale(72)}
              height={moderateScale(72)}
            />
          )}
          <CText
            align={'center'}
            style={[styles.ph20, styles.pt12]}
            color={colors.gray600}
            lineHeight={24}
            fontWeight={'400'}
            type={'r16'}>
            <CText color={colors.gray950} lineHeight={24} type={'m16'}>
              {item?.name}{' '}
            </CText>
            {item?.desc}
          </CText>
        </View>
      </View>
      <View style={[styles.pb50, styles.pt16]}>
        <TouchableOpacity style={[localStyles.bottomButtonCotainer]}>
          <View
            style={[
              localStyles.bottomButton,
              {
                backgroundColor: colors.gray100,
              },
            ]}>
            <BellOff />
          </View>
          <CText
            color={colors.gray900}
            fontWeight={'600'}
            lineHeight={24}
            type={'s16'}>
            Мэдэгдэл хүлээж авахгүй
          </CText>
        </TouchableOpacity>
        <TouchableOpacity style={[localStyles.bottomButtonCotainer]}>
          <View
            style={[
              localStyles.bottomButton,
              {
                backgroundColor: colors.gray100,
              },
            ]}>
            <BellMinus />
          </View>
          <CText
            color={colors.gray900}
            fontWeight={'600'}
            lineHeight={24}
            type={'s16'}>
            Мэдэгдлийг устгах
          </CText>
        </TouchableOpacity>
      </View>
    </ActionSheet>
  );
};

const localStyles = StyleSheet.create({
  actionSheetContainer: {
    ...styles.ph16,
  },
  imageStyle: {
    height: moderateScale(72),
    width: moderateScale(72),
    borderRadius: moderateScale(999),
  },
  bottomButtonCotainer: {
    ...styles.rowStart,
  },
  bottomButton: {
    ...styles.rowStart,
    ...styles.p10,
    ...styles.mv5,
    ...styles.ml5,
    ...styles.mr10,
    borderRadius: moderateScale(999),
  },
});

export default NotificationModal;
