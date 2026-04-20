// Library Imports
import React, {useState} from 'react';
import {FlatList, RefreshControl} from 'react-native';

// General usage imports
import {styles} from '../../../themes';

//custom imports
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {useSelector} from 'react-redux';
import {AppBarWithSearchAdvertise} from '../../../components/common/CHeader';
import Spacer from '../../../common/spacer';
import FilterButtons from '../../../components/advertise/filterButtons';
import {useGetSearchAds, useGetSelectedCategory} from '../../../api/bazaar';
import SubCategory from '../../../components/advertise/sub-category';
import AdsCard from '../../../components/advertise/ads-card';
import {StackNav} from '../../../navigation/NavigationKeys';
import {AdsCategorySkeloton} from '../../../components/common/Cskeletons';

// rendering main return ----------------------------------------------------------------------------
export default function CategoryList({navigation, route}) {
  const id = route?.params;
  const colors = useSelector(state => state.theme.theme);
  const [isFocused, setIsFocused] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [datas, setDatas] = useState({
    sorted_id: id || null,
  });

  const {selectCategory, selectCategoryError, selectCategoryFetcher} =
    useGetSelectedCategory(id);
  const {ads, adsError, adsLoading, adsEmpty, adsFetcher} =
    useGetSearchAds(datas);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await adsFetcher();
      await selectCategoryFetcher();
    } catch (error) {
      console.error('Error refreshing data', error);
    } finally {
      setRefreshing(false);
    }
  };

  const handlePressAd = (id, ref_id) => {
    navigation.navigate(StackNav.AdsDetail, {id, ref_id});
  };

  const handlePressCategory = ref_id => {
    console.log(ref_id);
    setDatas(prevState => ({
      ...prevState,
      sorted_id: ref_id,
    }));
  };

  const renderAds = ({item}) => {
    return (
      <>
        <Spacer height={16} />
        <AdsCard data={item} onPress={handlePressAd} />
      </>
    );
  };

  const renderMain = (
    <FlatList
      style={[, {backgroundColor: colors.white}]}
      keyExtractor={(item, index) => index.toString()}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <>
          <Spacer height={4} />
          <FilterButtons />
          <Spacer height={8} />
          {!selectCategoryError && (
            <SubCategory
              selectCategory={selectCategory}
              onPressCategory={handlePressCategory}
            />
          )}
        </>
      }
      data={ads}
      renderItem={renderAds}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
  // main render
  return (
    <CSafeAreaView style={[styles.flex, {backgroundColor: colors.white}]}>
      <AppBarWithSearchAdvertise
        setIsFocused={setIsFocused}
        length={selectCategory?.total_post}
      />
      {adsLoading == false ? renderMain : <AdsCategorySkeloton />}
    </CSafeAreaView>
  );
}
