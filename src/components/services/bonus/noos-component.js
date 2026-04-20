import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import {useSelector} from 'react-redux';
import {styles} from '../../../themes';
import {moderateScale} from '../../../common/constants';
import Spacer from '../../../common/spacer';
import {InfoYellow} from '../../../assets/svgs';

const NoosComponent = () => {
  const colors = useSelector(state => state.theme.theme);

  const renderInfo = ({tag, name, type = false}) => {
    return (
      <View style={[localStyles.infoContainer]}>
        <CText color={colors.gray800} lineHeight={20} type={'m14'}>
          {tag}
        </CText>
        <>
          {!type ? (
            <CText
              fontWeight={'700'}
              color={colors.gray800}
              lineHeight={20}
              type={'B14'}>
              {name}
            </CText>
          ) : (
            <View
              style={[
                localStyles.tagStyle,
                {
                  backgroundColor: colors.primary700,
                },
              ]}>
              <CText color={colors.white} lineHeight={20} type={'m14'}>
                Хянагдаж байна
              </CText>
            </View>
          )}
        </>
      </View>
    );
  };

  const renderYellowCardText = ({tag, name}) => {
    return (
      <View style={[localStyles.infoContainer]}>
        <CText color={colors.white} lineHeight={20} type={'m14'}>
          {tag}
        </CText>
        <CText
          fontWeight={'700'}
          color={colors.white}
          lineHeight={20}
          type={'B14'}>
          {name}
        </CText>
      </View>
    );
  };
  return (
    <TouchableOpacity
      style={[
        localStyles.container,
        {
          backgroundColor: colors.primary700,
        },
      ]}>
      <View style={[styles.center]}>
        <CText
          color={colors.white}
          fontWeight={'600'}
          lineHeight={24}
          type={'s16'}>
          Хонины ноос
        </CText>
      </View>

      <Spacer height={12} />
      <View style={[localStyles.frameStyle]}>
        <CText
          style={localStyles.text}
          fontWeight={'600'}
          color={colors.white}
          lineHeight={20}
          type={'s14'}>
          Урамшуулалд бүртгүүлсэн огноо
        </CText>
        <View style={[localStyles.dateContainerStyle]}>
          <CText
            style={localStyles.text}
            fontWeight={'600'}
            color={colors.white}
            lineHeight={20}
            type={'s14'}>
            2025.12.28
          </CText>
        </View>
      </View>
      <Spacer height={12} />
      <View
        style={[
          localStyles.infoContainerOut,
          {backgroundColor: 'rgba(255, 255, 255, 0.9)'},
        ]}>
        {renderInfo({tag: 'Хоршоо', name: 'Хоршооны нэр'})}
        <Spacer height={12} />
        {renderInfo({tag: 'Үйлдвэр', name: 'Үйлдвэрийн нэр'})}
        <Spacer height={12} />
        {renderInfo({tag: 'Тушаасан ноос', name: '400 кг'})}
        <Spacer height={12} />
        {renderInfo({tag: 'Урамшууллаас хасагдсан ноос', name: '40 кг'})}
        <Spacer height={12} />
        {renderInfo({tag: 'Урамшуулалд тооцогдсон ноос', name: '360 кг'})}
        <Spacer height={12} />
        {renderInfo({tag: 'Нийт урамшууллын дүн', name: '360,000₮'})}
        <Spacer height={12} />
        {renderInfo({
          tag: 'Төлөв',
          name: '360,000₮',
          type: true,
        })}
      </View>
      <Spacer height={12} />
      <View
        style={[
          localStyles.infoContainerOutYellowContainer,
          {borderColor: colors.yellow500},
        ]}>
        {renderYellowCardText({tag: 'Малын тоо', name: '400'})}
        <Spacer height={12} />
        {renderYellowCardText({tag: 'Дундаж гарц', name: '1.2 кг'})}
        <Spacer height={12} />
        {renderYellowCardText({tag: 'Олгох боломжит хэмжээ', name: '480 кг'})}
      </View>
      <Spacer height={12} />
      <View style={[styles.rowSpaceBetween]}>
        <View style={[styles.selfStart]}>
          <InfoYellow />
        </View>
        <CText
          lineHeight={20}
          fontWeight={'400'}
          color={colors.white}
          type={'r14'}>
          Таны малын тооноос хамаарч тушаасан түүхий эдийг боломжит хэмжээгээр
          урамшуулалд хамруулахыг анхаарна уу.
        </CText>
      </View>
    </TouchableOpacity>
  );
};

export default NoosComponent;

const localStyles = StyleSheet.create({
  container: {
    borderRadius: moderateScale(12),
    ...styles.pv16,
    ...styles.ph12,
  },

  frameStyle: {
    ...styles.p12,
    ...styles.rowSpaceBetween,
    borderRadius: moderateScale(10),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  dateContainerStyle: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    paddingHorizontal: moderateScale(6),
    borderRadius: moderateScale(4),
  },
  text: {
    letterSpacing: -0.5,
  },
  infoContainer: {
    ...styles.rowSpaceBetween,
  },
  infoContainerOut: {
    borderRadius: moderateScale(10),
    ...styles.p12,
  },
  infoContainerOutYellowContainer: {
    borderStyle: 'dashed',
    borderRadius: moderateScale(10),
    borderWidth: moderateScale(1),
    ...styles.ph12,
    ...styles.pv6,
  },
  tagStyle: {
    ...styles.ph10,
    ...styles.pv4,
    borderRadius: moderateScale(10),
  },
});
