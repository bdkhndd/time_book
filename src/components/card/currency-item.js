import {StyleSheet, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {commonColor, styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import {sCurrency, sCurrencyName} from '../../utils/shortDate';

const ItemCurrency = ({itm, index}) => {
  return (
    <View
      style={[
        localStyles.container,
        {
          borderBottomWidth: index === 3 ? moderateScale(0) : moderateScale(1),
          borderColor: commonColor.gray50,
        },
      ]}>
      <View style={styles.rowStart}>
        <View style={styles.pr8}>{sCurrency(itm?.name)}</View>
        <View>
          <CText color={commonColor.gray800} lineHeight={20} type={'m14'}>
            {sCurrencyName(itm?.name)}
          </CText>
          <CText color={commonColor.gray500} type={'m12'}>
            {itm?.name}
          </CText>
        </View>
      </View>
      <View style={styles.itemsEnd}>
        <CText
          fontWeight={'600'}
          color={commonColor.gray800}
          lineHeight={20}
          type={'s14'}>
          {itm?.price}
        </CText>
        <CText color={commonColor.gray500}>Бэлэн бус/Зарах</CText>
      </View>
    </View>
  );
};

export default ItemCurrency;

const localStyles = StyleSheet.create({
  container: {
    ...styles.rowSpaceBetween,
    ...styles.pv12,
  },
});
