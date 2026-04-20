import {FlatList, StyleSheet, View} from 'react-native';
import React, {useRef, useState} from 'react';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import {styles} from '../../../themes';
import {Minus, TrendDown, TrendUp} from '../../../assets/svgs';
import CText from '../../../components/common/CText';
import {useSelector} from 'react-redux';
import {moderateScale} from '../../../common/constants';
import {useGetCurrencies} from '../../../api/currencies';
import {
  getWeekdayName,
  sCurrency,
  sCurrencyName,
  sShortDay,
} from '../../../utils/shortDate';
import {TouchableOpacity} from 'react-native';
import CurrencyModal from '../../../components/models/CurrencyModal';

const CurrencyDetail = () => {
  const colors = useSelector(state => state.theme.theme);
  const {currency, currencyLoading, currencyError} = useGetCurrencies(2);
  console.log(currency);

  const Currencies = currency[0]?.Currencies || [];
  const date = currency[0]?.date || '';
  const days = getWeekdayName(date);
  const actionSheetRef = useRef(null);
  const [state, setState] = useState(null);

  // Safely access before7days
  const before7days = currency[1] || {Currencies: []};

  const handlePressCurrency = item => {
    actionSheetRef.current?.show(item);
    setState(item);
  };

  const renderCurrency = ({item, index}) => {
    const {name, price} = item;
    const pastPrice =
      before7days?.Currencies?.find(currency => currency.name === name)
        ?.price || 0;

    const difference = !isNaN(price - pastPrice) ? price - pastPrice : 0;
    const isIncrease = difference > 0;
    const isEqual = difference === 0;
    return (
      <TouchableOpacity
        key={index}
        onPress={() => handlePressCurrency(item)}
        style={[localStyles.cardStyle, {borderColor: colors.gray100}]}>
        <View style={[styles.rowStart]}>
          {sCurrency(name)}
          <View style={[styles.pl12]}>
            <CText color={colors.gray950} lineHeight={20} type={'m14'}>
              {sCurrencyName(name)}
            </CText>
            <CText color={colors.gray500} type={'m12'}>
              {name}
            </CText>
          </View>
        </View>
        <View style={[styles.itemsEnd]}>
          <CText
            color={colors.gray950}
            fontWeight={'600'}
            lineHeight={20}
            type={'m14'}>
            {price}
          </CText>
          <View style={styles.rowEnd}>
            {isEqual ? <Minus /> : isIncrease ? <TrendUp /> : <TrendDown />}
            <CText style={styles.ml5} color={colors.gray500} type={'m12'}>
              {difference.toFixed(2)}
            </CText>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderList = (
    <FlatList
      data={Currencies}
      renderItem={renderCurrency}
      showsVerticalScrollIndicator={false}
      keyExtractor={(item, index) => index.toString()}
      ListHeaderComponent={
        <>
          <View
            style={[
              localStyles.headerDateContainer,
              {borderColor: colors.gray100, backgroundColor: colors.gray50},
            ]}>
            <CText color={colors.gray950} lineHeight={20} type={'m14'}>
              {date}
            </CText>
            <CText color={colors.gray600} lineHeight={20} type={'m14'}>
              {sShortDay(days)}
            </CText>
          </View>
        </>
      }
    />
  );
  return (
    <CSafeAreaView style={[localStyles.container]}>
      <CHeader total={'Валютын ханш'} />
      {!currencyError && currencyLoading == false && renderList}
      <CurrencyModal SheetRef={actionSheetRef} item={state} />
    </CSafeAreaView>
  );
};

export default CurrencyDetail;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
  },
  cardStyle: {
    ...styles.ph16,
    ...styles.pv12,
    ...styles.rowSpaceBetween,
    borderBottomWidth: moderateScale(1),
  },
  headerDateContainer: {
    ...styles.rowSpaceBetween,
    ...styles.ph16,
    ...styles.pv10,
    borderBottomWidth: moderateScale(1),
  },
});
