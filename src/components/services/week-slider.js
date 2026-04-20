import React, {useEffect, useRef, useState} from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity,
  InteractionManager,
} from 'react-native';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  startOfMonth,
  startOfToday,
  subMonths,
} from 'date-fns';
import {deviceWidth, moderateScale} from '../../common/constants';
import {useSelector} from 'react-redux';
import {commonColor, styles} from '../../themes';
import CText from '../common/CText';
import {ArrowLeftCal, ArrowRightCal} from '../../assets/svgs';
import LinearGradient from 'react-native-linear-gradient';
import GridCard from './grid-card';
import {Constant} from '../../common/test';
import Spacer from '../../common/spacer';
import {useGetZurhaiMount} from '../../api/services/horoscope';

const daysArray = Array.from({length: 30}, (_, i) => {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate() + i); // Safely clone
});
const WeekSlider = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [state, setState] = useState();
  const [selectedDate, setSelectedDate] = useState(
    format(startOfToday(), 'yyyy-MM-dd'),
  );
  const day = selectedDate.split('-')[2];
  const colors = useSelector(state => state.theme.theme);
  const flatListRef = useRef(null);

  const {zurhai, zurhaiLoading, zurhaiError, zurhaiFetcher} =
    useGetZurhaiMount(currentDate);

  // Generate date list with matching zurhai data
  const generateCalendarWithZurhai = () => {
    const start = startOfMonth(currentDate);
    const end = endOfMonth(currentDate);
    const days = eachDayOfInterval({start, end});

    // Convert zurhai to a map for faster lookup
    const zurhaiMap = {};
    zurhai?.forEach(item => {
      const dateKey = format(new Date(item?.day_date), 'yyyy-MM-dd'); // normalize date format
      zurhaiMap[dateKey] = item;
    });

    // Combine each day with zurhai data
    return days.map(day => {
      const dateKey = format(day, 'yyyy-MM-dd');
      return {
        date: day,
        zurhai: zurhaiMap[dateKey] || null,
      };
    });
  };

  const todayIndex = daysArray.findIndex(
    day => format(day, 'yyyy-MM-dd') === format(startOfToday(), 'yyyy-MM-dd'),
  );
  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      if (flatListRef.current) {
        flatListRef.current.scrollToIndex({
          index: todayIndex,
          animated: true,
          viewPosition: 0.5,
        });
      }
    });
  }, [todayIndex]);
  // Handle day selection and center it
  const handleDayPress = (item, index) => {
    const {date, zurhai} = item;
    setState(zurhai);

    setSelectedDate(format(date, 'yyyy-MM-dd'));
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.5,
      });
    }
  };

  const dates = generateCalendarWithZurhai();
  const handleNextMonth = () => {
    setCurrentDate(prev => addMonths(prev, 1));
  };

  // Move to the previous month
  const handlePrevMonth = () => {
    setCurrentDate(prev => subMonths(prev, 1));
  };

  // Render a single day box
  const renderDay = ({item, index}) => {
    const {date, zurhai} = item;
    const isSelected = format(date, 'yyyy-MM-dd') === selectedDate;
    const formattedDay = format(date, 'd');
    return (
      <View>
        <TouchableOpacity
          style={[
            localStyles.dayContainer,
            {borderColor: isSelected ? colors.gray900 : colors.gray100},
            isSelected && {backgroundColor: colors.gray900},
          ]}
          onPress={() => handleDayPress(item, index)}>
          <View style={[styles.rowSpaceBetween, styles.ph8, styles.pt12]}>
            <CText
              fontWeight={'400'}
              type={'r16'}
              lineHeight={24}
              color={isSelected ? colors.white : colors.gray950}>
              {formattedDay}
            </CText>
            <CText
              fontWeight={'400'}
              type={'r12'}
              color={isSelected ? colors.white : colors.gray400}>
              {formattedDay}
            </CText>
          </View>
          <View style={localStyles.iconsContainer}>
            {Constant.map((item, itemIndex) => {
              const matchedDay = zurhai?.day_attributes.find(
                day => day?.attribute_id === item?.id,
              );

              return matchedDay ? (
                <LinearGradient
                  key={itemIndex}
                  colors={item?.bColor}
                  style={[
                    localStyles.iconOrange,
                    {
                      width: moderateScale(item?.text == 'ДБ' ? 30 : 24),
                      height: moderateScale(item?.text == 'ДБ' ? 30 : 24),
                      borderWidth: moderateScale(1.5),
                      borderColor: isSelected ? colors.gray900 : colors.white,
                    },
                  ]}>
                  {item?.icon ? (
                    item?.icon
                  ) : (
                    <CText
                      style={styles.selfCenter}
                      lineHeight={13}
                      align={'center'}
                      type={'b12'}
                      color={commonColor.white}>
                      {item?.text}
                    </CText>
                  )}
                </LinearGradient>
              ) : null;
            })}
          </View>
        </TouchableOpacity>
        {isSelected && (
          <View
            style={[
              localStyles.bottomGreenDot,
              {
                backgroundColor: colors.green500,
                borderColor: colors.white,
              },
            ]}
          />
        )}
      </View>
    );
  };

  return (
    <View style={[localStyles.container, {borderColor: colors.gray100}]}>
      {zurhaiLoading == false && !zurhaiError && (
        <>
          <View
            style={[
              styles.rowSpaceBetween,
              styles.ph16,
              styles.pt16,
              styles.pb12,
            ]}>
            <TouchableOpacity onPress={handlePrevMonth} style={[styles.p12]}>
              <ArrowLeftCal />
            </TouchableOpacity>
            <CText
              align={'center'}
              lineHeight={24}
              fontWeight={'600'}
              type={'s16'}
              color={colors.gray700}>
              {format(currentDate, 'yyyy')} оны {format(currentDate, 'MM')}-р
              сар
            </CText>
            <TouchableOpacity onPress={handleNextMonth} style={[styles.p12]}>
              <ArrowRightCal stroke="blue" />
            </TouchableOpacity>
          </View>

          <FlatList
            ref={flatListRef}
            data={dates}
            renderItem={renderDay}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            initialScrollIndex={day - 2}
            showsHorizontalScrollIndicator={false}
            getItemLayout={(data, index) => ({
              length: deviceWidth / 5 + 5 + 8,
              offset: (deviceWidth / 5 + 5 + 8) * index,
              index,
            })}
          />
          {state && <GridCard data={state} />}
          {state && (
            <>
              <Spacer height={16} />
              <View style={[styles.ph16]}>
                <CText
                  fontWeight={'400'}
                  lineHeight={20}
                  type={'r14'}
                  color={colors.gray700}>
                  {state?.detail}
                </CText>
              </View>
              <Spacer height={24} />
            </>
          )}
        </>
      )}
    </View>
  );
};

export default WeekSlider;

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    borderTopWidth: 1,
  },

  dayContainer: {
    width: deviceWidth / 5 + 5,
    height: deviceWidth / 5,
    marginHorizontal: 4,
    borderRadius: 8,
    elevation: 2,
    borderWidth: moderateScale(1.28),
  },

  iconsContainer: {
    ...styles.rowStart,
    ...styles.ph8,
    marginTop: 4,
  },
  iconOrange: {
    ...styles.center,
    ...styles.p6,
    borderRadius: moderateScale(999),
    marginRight: -4,
  },
  iconRed: {
    backgroundColor: '#FFA500',
    ...styles.center,
    borderRadius: 12,
    height: 24,
    width: 24,
  },

  bottomGreenDot: {
    height: 8,
    width: 8,
    borderRadius: 100,
    position: 'absolute',
    bottom: -2,
    alignSelf: 'center',
    borderWidth: 1.5,
  },
});
