import {FlatList, View} from 'react-native';
import React from 'react';
import {styles} from '../../themes';
import {sCurrency} from '../../utils/shortDate';
import CurrencyListItem from '../lists/CurrencyListItem';

const Currency = ({onPress, currencyData, errorCurrency}) => {
  const slicedArray =
    currencyData && currencyData.length >= 5 ? currencyData.slice(0, 5) : [];
  const renderCurrency = ({item, index}) => {
    const currencyFlag = sCurrency(item?.name);
    return (
      <CurrencyListItem
        item={item}
        index={index}
        currency={slicedArray}
        currencyFlag={currencyFlag}
        onPressCurrency={onPress}
      />
    );
  };

  const renderCurrencies = (
    <FlatList data={slicedArray} renderItem={renderCurrency} />
  );

  return (
    <View style={styles.pb16}>
      {currencyData && !errorCurrency && renderCurrencies}
    </View>
  );
};

export default Currency;
