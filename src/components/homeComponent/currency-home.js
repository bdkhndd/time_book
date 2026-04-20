import {StyleSheet, View, FlatList} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import ItemCurrency from '../card/currency-item';
import {useSelector} from 'react-redux';

const CurrencyHome = ({onPressSeeAll, currency_data}) => {
  const colors = useSelector(state => state.theme.theme);

  const FilteredCurrency = data => {
    if (!Array.isArray(data) || data.length === 0) return [];

    const currency = data[0]?.Currencies;
    const filteredCurrencies = currency?.filter(
      item => ['USD', 'CNY', 'RUB', 'KRW'].includes(item?.name), // Adjust based on your data structure
    );

    return filteredCurrencies;
  };

  const renderItems = ({item, index}) => {
    return <ItemCurrency itm={item} index={index} />;
  };
  return (
    <View style={[styles.pb20]}>
      <View style={[styles.ph16]}>
        <SubHeader
          onPressSeeAll={onPressSeeAll}
          title1={'Валютын ханш'}
          title2={'Бүгд'}
          type1={'r12'}
        />
      </View>
      <View style={[styles.ph16, styles.pt12]}>
        <FlatList
          data={FilteredCurrency(currency_data)}
          renderItem={renderItems}
          keyExtractor={(item, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
          style={[localStyles.listContain, {backgroundColor: colors.white}]}
        />
      </View>
    </View>
  );
};

export default CurrencyHome;

const localStyles = StyleSheet.create({
  listContain: {
    ...styles.ph16,
    ...styles.pv5,
    borderRadius: moderateScale(12),
  },
});
