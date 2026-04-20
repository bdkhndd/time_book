// Library Imports
import React, {useState} from 'react';
import {FlatList, RefreshControl} from 'react-native';

// General usage imports
import {styles} from '../../../themes';

//custom imports
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {useSelector} from 'react-redux';
import {AppBarWithSearchAdvertise} from '../../../components/common/CHeader';
import {useGetDetail, useGetSimilarPosts} from '../../../api/bazaar';
import DetailHeader from '../../../components/advertise/detail-header';
import PlusData from '../../../components/advertise/plus-data';
import DetailContact from '../../../components/advertise/detail-contact';
import SimilarPosts from '../../../components/advertise/similar-posts';

// rendering main return ----------------------------------------------------------------------------
export default function AdsDetail({navigation, route}) {
  const {id, ref_id} = route?.params;
  const colors = useSelector(state => state.theme.theme);
  const [isFocused, setIsFocused] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  //api
  const {similar, similarError, similarLoading, similarFetcher} =
    useGetSimilarPosts(ref_id);
  const {detail, detailLoading, detailError, detailFetcher} = useGetDetail(id);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await similarFetcher();
      await detailFetcher();
    } catch (error) {
      console.error('Error refreshing data', error);
    } finally {
      setRefreshing(false);
    }
  };

  // main render
  return (
    <CSafeAreaView style={[styles.flex, {backgroundColor: colors.white}]}>
      <AppBarWithSearchAdvertise setIsFocused={setIsFocused} />
      {!detailError && detailLoading == false && (
        <FlatList
          style={[, {backgroundColor: colors.gray50}]}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <>
              <DetailHeader detail={detail} />
              {detail?.detail_json && <PlusData data={detail?.detail_json} />}
              <DetailContact data={detail} />
              {similarLoading == false && !similarError && (
                <SimilarPosts similar={similar} />
              )}
            </>
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </CSafeAreaView>
  );
}
