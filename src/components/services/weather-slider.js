import React, {useRef, useState} from 'react';
import {StyleSheet, View, TouchableOpacity, FlatList} from 'react-native';
import {deviceWidth, moderateScale} from '../../common/constants';
import {useSelector} from 'react-redux';
import {styles} from '../../themes';
import CText from '../common/CText';
import {ChevronRight, CloudSun, Mark} from '../../assets/svgs';
import Spacer from '../../common/spacer';
import WeatherHome from '../homeComponent/weather-home';
import {useGetWeather} from '../../api/services/weather-api';
import {formatDate} from '../../utils/formatTime';
import {AimagSheet} from '../models/CModalsSheet';

const WeatherSlider = () => {
  const colors = useSelector(state => state.theme.theme);
  const actionSheetRef = useRef(null);
  const [selectedAimag, setSelectedAimag] = useState();

  const {weather, weatherLoading, weatherError} = useGetWeather({
    lon: selectedAimag ? selectedAimag?.aimag?.lon : '105.952403',
    lat: selectedAimag ? selectedAimag?.aimag?.lat : '49.476783',
  });

  const handlePressLocation = () => {
    actionSheetRef.current?.show();
  };
  const selectLocation = (aimag, aimag_name) => {
    setSelectedAimag({aimag, aimag_name});
  };
  // Handle day selection and center it
  const renderWeather = ({item, index}) => {
    const {temperature_day, temperature_night, date} = item;

    const convertedDate = formatDate(date);
    return (
      <View style={[localStyles.itmSection, {backgroundColor: colors.white}]}>
        <Spacer height={20} />
        <View>
          <CText
            color={colors.gray800}
            lineHeight={20}
            align={'center'}
            type={'m14'}>
            {convertedDate?.weekdayName}
          </CText>
          <CText type={'r12'} fontWeight={'400'} color={colors.gray500}>
            {convertedDate?.formattedDate}
          </CText>
        </View>
        <Spacer height={8} />
        <CloudSun width={48} height={48} />
        <Spacer height={8} />

        <View style={styles.rowCenter}>
          <CText
            color={colors.gray800}
            fontWeight={'600'}
            lineHeight={28}
            type={'s18'}>
            {temperature_day}°
          </CText>
          <CText
            color={colors.gray600}
            fontWeight={'600'}
            lineHeight={24}
            type={'s16'}>
            / {temperature_night}°
          </CText>
        </View>
        <Spacer height={20} />
      </View>
    );
  };
  return (
    <View style={[localStyles.container, {borderColor: colors.gray100}]}>
      <View style={[styles.ph16]}>
        <Spacer height={16} />
        <TouchableOpacity
          onPress={handlePressLocation}
          style={[
            localStyles.locationButton,
            {backgroundColor: colors.white, borderColor: colors.gray200},
          ]}>
          <CText
            lineHeight={24}
            type={'r16'}
            fontWeight={'400'}
            color={colors.gray500}>
            {selectedAimag
              ? `${selectedAimag?.aimag_name} / ${selectedAimag?.aimag?.sum_name}`
              : 'Байршил сонгох'}
          </CText>
          <ChevronRight width={24} height={24} />
        </TouchableOpacity>
        <Spacer height={16} />
        {weather?.[0] && (
          <WeatherHome data={weather[0]} icon={<Mark />} chevronRight={true} />
        )}
        <CText
          color={colors.gray950}
          lineHeight={24}
          fontWeight={'600'}
          type={'s16'}>
          5 хоногийн урьдчилсан мэдээ
        </CText>
        <Spacer height={12} />
        <FlatList
          data={weather}
          renderItem={renderWeather}
          style={[localStyles.firstStyle]}
          showsHorizontalScrollIndicator={false}
          horizontal
        />
      </View>

      <AimagSheet SheetRef={actionSheetRef} selectLocationTo={selectLocation} />
    </View>
  );
};

export default WeatherSlider;

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
  },

  locationButton: {
    ...styles.rowSpaceBetween,
    ...styles.ph16,
    ...styles.pv12,
    borderWidth: moderateScale(1.28),
    borderRadius: moderateScale(8),
    shadowColor: 'rgba(105, 121, 142, 0.04)',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 3,
  },
  itmSection: {
    width: deviceWidth / 3,
    ...styles.mr8,
    ...styles.flexCenter,
    borderRadius: moderateScale(16),
    shadowColor: 'rgba(105, 121, 142, 0.04)',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 3,
  },
});
