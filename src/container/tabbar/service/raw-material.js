// Library Imports
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';

// Redux
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import {useSelector} from 'react-redux';
import {ArrowGreenUp, ArrowRedDown} from '../../../assets/svgs';
import CText from '../../../components/common/CText';
import {deviceWidth, moderateScale} from '../../../common/constants';
import {styles} from '../../../themes';
import RawModal from '../../../components/models/raw-modal';
import {useGetRawCategory, useGetRawProductList} from '../../../api';
import {
  formatCurrency,
  formatNumberPrice,
  formatpercent,
  fToMnNowDate,
} from '../../../utils/formatTime';
import {useFocusEffect} from '@react-navigation/native';

export default function RawMaterialScreen({navigation}) {
  const actionSheetRef = useRef(null);
  const colors = useSelector(state => state.theme.theme);
  const [state, setState] = useState();
  const [Sgroupd_id, setGroup_id] = useState('');

  const [selectedCategory, setSelectedCategory] = useState('all');
  const {category, categoryError, categoryLoading} = useGetRawCategory({
    per_page: 20,
  });

  const today = new Date();
  const filter = useMemo(() => {
    if (selectedCategory === 'all') {
      return {
        last: true,
      };
    }

    return {
      filter: [
        {
          field_name: 'group_id',
          operation: '=',
          value: Sgroupd_id.toString(),
        },
      ],
      last: true,
    };
  }, [Sgroupd_id, selectedCategory]);

  const {product, productError, productLoading, productFetcher} =
    useGetRawProductList(filter);

  useFocusEffect(
    useCallback(() => {
      productFetcher();
    }, [filter]),
  );
  const safeAddAllOption = array => {
    const ALL_ITEM = {
      id: 0,
      group_id: 0,
      group_name: 'Бүгд',
      group_code: 'all',
    };

    if (!Array.isArray(array)) return [ALL_ITEM];
    const alreadyExists = array.some(item => item?.group_name === 'Бүгд');
    if (alreadyExists) return array;

    return [ALL_ITEM, ...array];
  };
  const finalGroups = useMemo(() => safeAddAllOption(category), [category]);

  const handlePressCurrency = item => {
    actionSheetRef.current?.show(item);
    setSelectedCategory(item);
  };
  const handlePressCategory = item => {
    setSelectedCategory(item?.group_code);
    setGroup_id(item?.group_id);
  };

  const renderItem = ({item, index}) => {
    const {prod_name, avg_price, before_avg_price} = item;

    return (
      <TouchableOpacity
        key={index}
        onPress={() => handlePressCurrency(item)}
        style={[
          localStyles.itemCtaoner,
          {
            borderColor: colors.gray100,
            backgroundColor: colors.white,
          },
        ]}>
        <View style={[styles.rowStart, {width: deviceWidth / 1.7}]}>
          <CText color={colors.gray950} lineHeight={20} type={'m14'}>
            {prod_name}
          </CText>
        </View>
        <View style={[styles.rowEnd]}>
          <View style={[styles.mr6]}>
            {formatpercent(avg_price, before_avg_price) == true ? (
              <ArrowGreenUp width={16} height={16} />
            ) : (
              <ArrowRedDown width={16} height={16} />
            )}
          </View>

          <CText
            color={colors.gray950}
            fontWeight={'600'}
            lineHeight={20}
            type={'s14'}>
            {formatNumberPrice(avg_price)}₮
          </CText>
        </View>
      </TouchableOpacity>
    );
  };

  const renderCategory = ({item, index}) => {
    const {group_name, group_code} = item;

    const isActive = selectedCategory === group_code;
    return (
      <TouchableOpacity
        key={index}
        onPress={() => handlePressCategory(item)}
        style={[
          localStyles.categoryItem,
          isActive && localStyles.categoryActive,
        ]}>
        <CText
          type="m13"
          fontWeight={'600'}
          color={isActive ? colors.gray950 : colors.gray600}>
          {group_name}
        </CText>
      </TouchableOpacity>
    );
  };
  return (
    <CSafeAreaView>
      <CHeader total={'Түүхий эдийн ханш'} />

      <View style={[{backgroundColor: colors.gray50, flex: 1}]}>
        <FlatList
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id}
          contentContainerStyle={[colors.gray50, {flex: 1}]}
          renderItem={renderItem}
          data={product}
          ListHeaderComponent={
            <>
              <FlatList
                data={finalGroups}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item.id}
                renderItem={renderCategory}
                contentContainerStyle={[localStyles.topcategorycontainer]}
              />
              <View style={[styles.ph16, styles.pv8]}>
                <CText
                  lineHeight={20}
                  type={'r14'}
                  fontWeight={'400'}
                  color={colors.gray500}>
                  Сүүлд шинэчлэгдсэн огноо · {fToMnNowDate(today)}
                </CText>
              </View>
            </>
          }
        />
      </View>

      <RawModal SheetRef={actionSheetRef} item={state} />
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  categoryItem: {
    borderRadius: moderateScale(8),
    marginRight: moderateScale(8),
    ...styles.ph12,
    ...styles.pv8,
  },
  categoryActive: {
    backgroundColor: '#FFFFFF',
  },
  itemCtaoner: {
    ...styles.rowSpaceBetween,
    ...styles.ph16,
    ...styles.pv12,
    borderBottomWidth: moderateScale(1),
  },

  topcategorycontainer: {
    ...styles.ph16,
    ...styles.pv8,
  },
});
