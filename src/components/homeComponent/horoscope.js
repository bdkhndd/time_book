import {StyleSheet, View, TouchableOpacity} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {commonColor, styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import CText from '../common/CText';
import LinearGradient from 'react-native-linear-gradient';
import {fToMnNowDate, getMongolianWeekday} from '../../utils/formatTime';
import {Constant} from '../../common/test';
import {StackNav} from '../../navigation/NavigationKeys';
import {useNavigation} from '@react-navigation/native';

const Horoscope = ({zurhai}) => {
  const navigation = useNavigation();

  const {
    Link,
    Seat,
    count,
    haircut,
    sun,
    StrongLink,
    day_date,
    day_attributes,
  } = zurhai;

  console.log(zurhai);

  const handlePressDetail = () => {
    navigation.navigate(StackNav.Zurhai);
  };

  return (
    <View style={[localStyles.container, {backgroundColor: commonColor.white}]}>
      <TouchableOpacity onPress={handlePressDetail} style={[styles.p16]}>
        <SubHeader
          onPressSeeAll={handlePressDetail}
          type={'s14'}
          title1={'Цаг тооны бичиг'}
          title2={'Дэлгэрэнгүй'}
          type1={'r12'}
        />
      </TouchableOpacity>
      <View
        style={[
          localStyles.weatherContain,
          {
            backgroundColor: commonColor.gray50,
          },
        ]}>
        <View style={[{borderBottomWidth: 1, borderColor: commonColor.gray50}]}>
          <View
            style={[localStyles.hdays, {backgroundColor: commonColor.white}]}>
            <View>
              <View style={styles.rowStart}>
                <CText
                  fontWeight={'600'}
                  lineHeight={20}
                  type={'s14'}
                  color={commonColor.orange}>
                  {fToMnNowDate(day_date)}
                </CText>
                <CText
                  fontWeight={'600'}
                  lineHeight={20}
                  type={'s14'}
                  color={commonColor.orange50}>
                  {'  '}•{'  '}
                </CText>
                <CText
                  fontWeight={'600'}
                  lineHeight={20}
                  type={'s14'}
                  color={commonColor.orange}>
                  {getMongolianWeekday(day_date)}
                </CText>
              </View>
              <CText
                fontWeight={'500'}
                type={'m12'}
                color={commonColor.gray500}>
                {count}
              </CText>
            </View>
            <View style={[styles.selfStart, styles.rowStart]}>
              {Constant.map((item, itemIndex) => {
                const matchedDay = day_attributes.find(
                  day => day?.attribute_id === item?.id,
                );

                return matchedDay ? (
                  <LinearGradient
                    key={itemIndex}
                    colors={item?.bColor}
                    style={[
                      localStyles.attributeStyle,
                      {
                        width: moderateScale(item?.text == 'ДБ' ? 30 : 24),
                      },
                    ]}>
                    {item?.icon ? (
                      item?.icon
                    ) : (
                      <CText
                        style={styles.selfCenter}
                        lineHeight={13}
                        type={'b12'}
                        color={commonColor.white}>
                        {item?.text}
                      </CText>
                    )}
                  </LinearGradient>
                ) : null;
              })}
            </View>
          </View>
          <View
            style={[
              localStyles.secondRow,
              {backgroundColor: commonColor.white},
            ]}>
            <View>
              <View style={styles.rowStart}>
                <CText
                  fontWeight={'400'}
                  type={'r12'}
                  color={commonColor.gray400}>
                  Үз засуулбал
                </CText>
              </View>
              <CText
                lineHeight={20}
                fontWeight={'600'}
                type={'s14'}
                color={commonColor.gray700}>
                {haircut}
              </CText>
            </View>
          </View>
        </View>
        <View
          style={[localStyles.thirdRow, {backgroundColor: commonColor.white}]}>
          <View>
            <View style={styles.rowStart}>
              <CText
                fontWeight={'400'}
                type={'r12'}
                color={commonColor.gray400}>
                Барилдлага
              </CText>
            </View>
            <CText
              lineHeight={20}
              fontWeight={'600'}
              type={'s14'}
              color={commonColor.gray700}>
              {Link?.const_key}
            </CText>
          </View>
          <View style={styles.itemsEnd}>
            <CText fontWeight={'400'} type={'r12'} color={commonColor.gray400}>
              Наран ургах, шингэх
            </CText>

            <CText
              lineHeight={20}
              fontWeight={'600'}
              type={'s14'}
              color={commonColor.gray700}>
              {sun}
            </CText>
          </View>
        </View>
        <View
          style={[
            localStyles.fourtRow,
            {
              backgroundColor: commonColor.white,
              borderBottomRightRadius: moderateScale(16),
              borderBottomLeftRadius: moderateScale(16),
            },
          ]}>
          <View>
            <View style={styles.rowStart}>
              <CText
                fontWeight={'400'}
                type={'r12'}
                color={commonColor.gray400}>
                Шүтэн барилдлага
              </CText>
            </View>
            <CText
              lineHeight={20}
              fontWeight={'600'}
              type={'s14'}
              color={commonColor.gray700}>
              {StrongLink?.const_key}
            </CText>
          </View>
          <View style={styles.itemsEnd}>
            <CText fontWeight={'400'} type={'r12'} color={commonColor.gray400}>
              Суудал
            </CText>

            <CText
              lineHeight={20}
              fontWeight={'600'}
              type={'s14'}
              color={commonColor.gray700}>
              {Seat?.const_key}
            </CText>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Horoscope;

const localStyles = StyleSheet.create({
  container: {
    ...styles.mh16,
    borderTopLeftRadius: moderateScale(16),
    borderTopRightRadius: moderateScale(16),
  },
  weatherContain: {
    ...styles.pt1,
    ...styles.pb20,
  },
  hdays: {
    ...styles.rowSpaceBetween,
    ...styles.flex,
    ...styles.ph16,
    ...styles.pt16,
  },
  secondRow: {
    ...styles.pb10,
    ...styles.rowSpaceBetween,
    ...styles.flex,
    ...styles.ph16,
    ...styles.pt4,
  },
  thirdRow: {
    ...styles.rowSpaceBetween,
    ...styles.flex,
    ...styles.ph16,
    ...styles.pt16,
    ...styles.pb8,
    borderBottomWidth: 1,
    borderColor: commonColor.gray50,
  },
  fourtRow: {
    ...styles.rowSpaceBetween,
    ...styles.flex,
    ...styles.ph16,
    ...styles.pt16,
    ...styles.pb16,
    borderBottomWidth: 1,
    borderColor: commonColor.gray50,
  },
  attributeStyle: {
    ...styles.p6,
    borderRadius: moderateScale(999),
    height: moderateScale(24),
  },
});
