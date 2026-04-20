import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import {
  ArrowGreenUp,
  Camel,
  Cow,
  Goat_stats,
  Group,
  Horse_stats,
  Mongolia_stats,
  Sheep_stats,
} from '../../assets/svgs';
import {useSelector} from 'react-redux';
import Spacer from '../../common/spacer';
import {regionData} from '../../common/test';
import {formatMN} from '../../utils/formatTime';
import {SvgUri} from 'react-native-svg';
import variables from '../../constans/variables';

const Stats = ({animal}) => {
  const colors = useSelector(state => state.theme.theme);
  const seeAll = animal.filter(item => item?.animal_type === 'Бүгд');
  const horses = animal.filter(item => item?.animal_type === 'Адуу');
  const sheep = animal.filter(item => item?.animal_type === 'Хонь');
  const camel = animal.filter(item => item?.animal_type === 'Тэмээ');
  const cow = animal.filter(item => item?.animal_type === 'Үхэр');
  const goats = animal.filter(item => item?.animal_type === 'Ямаа');

  console.log(seeAll);

  // render border line
  const borderLine = (
    <View style={[{borderWidth: 0.5, borderColor: colors.gray200}]} />
  );

  // render items
  const renderRegion = ({item, index}) => {
    const {surname, count, type} = item;
    return (
      <View key={index} style={[styles.rowSpaceBetween]}>
        <View style={[styles.rowStart]}>
          <View style={[styles.mr5]}>
            <CText color={colors.gray200} type={'m12'}>
              {type}
            </CText>
          </View>
          <CText color={colors.gray300} type={'r12'} fontWeight={400}>
            {surname}
          </CText>
        </View>
        <CText color={colors.gray400} type={'m12'} fontWeight={400}>
          {count}
        </CText>
      </View>
    );
  };

  // render second row
  const secondRow = (horses, cow) => {
    return (
      <View style={[styles.flexRow, {backgroundColor: colors.primary700}]}>
        <View
          style={[
            {width: '50%', borderRightWidth: 0.5, borderColor: colors.gray200},
          ]}>
          <View style={[styles.p16]}>
            <View>
              <CText color={colors.white} type={'m12'}>
                Адуу
              </CText>
            </View>
            <>
              <CText
                fontWeight={600}
                color={colors.white}
                lineHeight={32}
                type={'s24'}>
                {formatMN(horses?.count)}
              </CText>
              <Spacer height={16} />
              <CText type={'m12'} color={colors.green500}>
                9.5%
              </CText>
            </>
          </View>
          <View style={[{position: 'absolute', right: 16, top: 16}]}>
            <Horse_stats />
          </View>
        </View>
        <View style={[{width: '50%'}]}>
          {/* // first column */}
          <View style={[styles.p16]}>
            <View>
              <CText color={colors.white} type={'m12'}>
                Үхэр
              </CText>
            </View>

            <View>
              <CText
                fontWeight={600}
                color={colors.white}
                lineHeight={32}
                type={'s24'}>
                {formatMN(cow?.count)}
              </CText>
              <Spacer height={16} />
              <CText type={'m12'} color={colors.green500}>
                9.5%
              </CText>
            </View>
          </View>
          <View style={[{position: 'absolute', right: 16, top: 16}]}>
            <Cow />
          </View>
        </View>
      </View>
    );
  };

  //render third row
  const thirdRow = (camel, sheep) => {
    return (
      <View style={[styles.flexRow, {backgroundColor: colors.primary700}]}>
        <View
          style={[
            {width: '50%', borderRightWidth: 0.5, borderColor: colors.gray200},
          ]}>
          <View style={[styles.p16]}>
            <View>
              <CText color={colors.white} type={'m12'}>
                Тэмээ
              </CText>
            </View>
            <>
              <CText
                fontWeight={600}
                color={colors.white}
                lineHeight={32}
                type={'s24'}>
                {formatMN(camel?.count)}
              </CText>
              <Spacer height={16} />
              <CText type={'m12'} color={colors.green500}>
                4.3%
              </CText>
            </>
          </View>
          <View style={[{position: 'absolute', right: 16, top: 16}]}>
            <Camel />
          </View>
        </View>
        <View style={[{width: '50%'}]}>
          {/* // first column */}
          <View style={[styles.p16]}>
            <View>
              <CText color={colors.white} type={'m12'}>
                Хонь
              </CText>
            </View>

            <View>
              <CText
                fontWeight={600}
                color={colors.white}
                lineHeight={32}
                type={'s24'}>
                {formatMN(sheep?.count)}
              </CText>
              <Spacer height={16} />
              <CText type={'m12'} color={colors.green500}>
                2.6%
              </CText>
            </View>
          </View>
          <View style={[{position: 'absolute', right: 16, top: 16}]}>
            <Sheep_stats />
          </View>
        </View>
      </View>
    );
  };

  //render last row on items
  const lastRow = goat => {
    return (
      <View
        style={[
          localStyles.lastContainerStyle,
          {backgroundColor: colors.primary700},
        ]}>
        <View
          style={[
            {width: '50%', borderRightWidth: 0.5, borderColor: colors.gray200},
          ]}>
          <View style={[styles.p16]}>
            <View>
              <CText color={colors.white} type={'m12'}>
                Ямаа
              </CText>
            </View>
            <>
              <CText
                fontWeight={600}
                color={colors.white}
                lineHeight={32}
                type={'s24'}>
                {formatMN(goat?.count)}
              </CText>
              <Spacer height={16} />
              <CText type={'m12'} color={colors.green500}>
                1.1%
              </CText>
            </>
          </View>
          <View style={[{position: 'absolute', right: 16, top: 16}]}>
            <Goat_stats />
          </View>
        </View>
        <View style={[{width: '50%'}]}>
          <FlatList
            data={regionData}
            renderItem={renderRegion}
            keyExtractor={(item, index) => index.toString()}
            style={[styles.p16]}
          />
        </View>
      </View>
    );
  };

  //render main
  return (
    <View
      style={[
        localStyles.container,
        {
          borderColor: colors.gray200,
        },
      ]}>
      <View
        style={[localStyles.headerstyle, {backgroundColor: colors.primary700}]}>
        <CText color={colors.white} fontWeight={600} type={'s12'}>
          {seeAll[0]?.Aimag?.aimag_name} аймгийн нийт толгой мал
        </CText>

        <Spacer height={12} />
        <View style={[styles.rowSpaceBetween]}>
          <View>
            <Mongolia_stats />
            <SvgUri
              width="50"
              height="50"
              // uri="https://example.com/aimag/41/eec7d9a5-4928-4a4f-b187-c8c5b60b1a96.svg"
              uri={`${variables.WEATHER}${seeAll[0]?.Aimag?.aimag_svg}`}
            />
          </View>

          <View>
            <CText
              fontWeight={600}
              color={colors.white}
              lineHeight={32}
              type={'s24'}>
              {formatMN(seeAll[0]?.count)}
            </CText>
            <View style={[styles.rowStart]}>
              <ArrowGreenUp />
              <CText color={colors.green500} lineHeight={24} type={'m16'}>
                0.8%
              </CText>
            </View>
          </View>
          <View>
            <Group />
          </View>
        </View>
      </View>
      {borderLine}
      {secondRow(horses[0], cow[0])}
      {borderLine}
      {thirdRow(camel[0], sheep[0])}
      {borderLine}
      {lastRow(goats[0])}
    </View>
  );
};

export default Stats;

const localStyles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    ...styles.mh16,
    borderWidth: 1,
    borderRadius: moderateScale(16),
  },
  headerstyle: {
    borderTopEndRadius: moderateScale(16),
    borderTopStartRadius: moderateScale(16),
    ...styles.p16,
  },
  lastContainerStyle: {
    borderBottomLeftRadius: moderateScale(16),
    borderBottomRightRadius: moderateScale(16),
    ...styles.flexRow,
  },
});
