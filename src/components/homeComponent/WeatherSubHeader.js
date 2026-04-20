import {StyleSheet, View} from 'react-native';
import React from 'react';
import {colors, commonColor, styles} from '../../themes';
import CText from '../common/CText';
import {Deer, Location_Green} from '../../assets/svgs';

const WeatherSubHeader = ({data}) => {
  return (
    <View style={[localStyles.contain]}>
      <View style={styles.rowSpaceBetween}>
        <View style={styles.rowStart}>
          <View style={[styles.pr8]}>
            <Deer />
          </View>
          <CText type={'s12'} color={commonColor.grayScale9}>
            ЦАГ АГААР
          </CText>
        </View>
        <View style={styles.rowEnd}>
          <View style={styles.pr8}>
            <Location_Green />
          </View>
          <CText type={'r12'}>{data?.aimag_name}</CText>
          <CText
            color={colors.placeHolderColor}
            type={'r2'}
            align={'center'}
            style={styles.ph5}>
            {'\u2B24'}
          </CText>
          <CText type={'r12'}>{data?.sum_name}</CText>
        </View>
      </View>
    </View>
  );
};

export default WeatherSubHeader;

const localStyles = StyleSheet.create({
  contain: {
    ...styles.ph16,
    ...styles.mv15,
  },
});
