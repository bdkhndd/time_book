import {StyleSheet, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import {useSelector} from 'react-redux';
import {ArrowleftIcon, ArrowrightIcon} from '../../assets/svgs';
import CText from './CText';
import DateTimePicker, {useDefaultStyles} from 'react-native-ui-datepicker';
import weekdaysMongolian from '../../utils/shortDate';

const RNCalendar = ({onDates, clearData}) => {
  const defaultStyles = useDefaultStyles();
  const colors = useSelector(state => state.theme.theme);
  const [selected, setSelected] = useState({
    startDate: null || '',
    endDate: null || '',
  });
  const renderDay = day => {
    const {
      rangeStart,
      rangeEnd,
      inRange,
      isSelected,
      isToday,
      rightCrop,
      leftCrop,
    } = day;

    useEffect(() => {
      setSelected({
        startDate: null || '',
        endDate: null || '',
      });
    }, [clearData]);
    const getColor = () => {
      if (rangeStart) {
        return colors.white;
      }
      if (rangeEnd) {
        return colors.white;
      }
      if (inRange) {
        return colors.primary500;
      }
      if (isToday) {
        return !rightCrop && !leftCrop ? colors.gray950 : colors.white;
      }
      return isSelected ? colors.white : colors.gray600;
    };
    const getType = () => {
      if (rangeStart) {
        return 'm14';
      }
      if (rangeEnd) {
        return 'm14';
      }
      return isSelected ? 'm14' : 'r14';
    };
    const getWeight = () => {
      if (rangeStart) {
        return '500';
      }
      if (rangeEnd) {
        return '500';
      }
      return isSelected ? '500' : '400';
    };
    return (
      <View style={defaultStyles.monthContainer}>
        <CText
          fontWeight={getWeight()}
          lineHeight={20}
          type={getType()}
          color={getColor()}>
          {day?.text}
        </CText>
      </View>
    );
  };

  const renderWeekday = weekday => {
    const selectedWeekday = weekdaysMongolian()[weekday?.index];
    return (
      <>
        <CText
          color={colors.gray600}
          align={'center'}
          lineHeight={20}
          type={'m14'}>
          {selectedWeekday}
        </CText>
      </>
    );
  };

  const handleDateChange = params => {
    setSelected(params);
    onDates(params);
  };

  return (
    <View style={[localStyles.container, {borderColor: colors.gray100}]}>
      <View style={[styles.ph16, styles.pv20]}>
        <DateTimePicker
          mode="range"
          startDate={selected.startDate}
          endDate={selected.endDate}
          onChange={handleDateChange}
          components={{
            Weekday: renderWeekday,
            Day: renderDay,
            IconPrev: <ArrowleftIcon />,
            IconNext: <ArrowrightIcon />,
          }}
          styles={{
            ...defaultStyles,
            range_start: {
              backgroundColor: colors.primary700,
              borderRadius: moderateScale(999),
            },
            range_end: {
              backgroundColor: colors.primary700,
              borderRadius: moderateScale(999),
            },
            range_fill: {
              backgroundColor: colors.primary50,
            },
            today: {
              backgroundColor: colors.gray50,
              borderRadius: moderateScale(999),
            },
            selected: {
              backgroundColor: colors.primary700,
              borderRadius: moderateScale(999),
            },
          }}
        />
      </View>
    </View>
  );
};

export default RNCalendar;

const localStyles = StyleSheet.create({
  container: {
    height: 370,
    borderWidth: moderateScale(1),
    ...styles.mh16,
    borderRadius: moderateScale(16),
  },
});
