// Library Imports
import React, {useEffect, useMemo, useState} from 'react';
import {FlatList, Alert, View, RefreshControl} from 'react-native';

//routes
import {StackNav} from '../../../navigation/NavigationKeys';
import {TabRoute} from '../../../navigation/NavigationRoutes';
//commons
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {styles} from '../../../themes';
import {useSelector} from 'react-redux';
import {useInternetConnection} from '../../../context/AuthContext/InternetConnectionContext';

//components
import TopHeader from '../../../components/common/TopHeader';
import Banner from '../../../components/homeComponent/Banner';

import {useHomeData} from '../../../api/useHomeService';
import Spacer from '../../../common/spacer';
import SearchBar from '../../../components/timebook/home_features/search-bar';
import SubHeader from '../../../components/SubHeader';
import {Sale} from '../../../assets/svgs';
import RecentlyAddedCompanies from '../../../components/timebook/home_features/recently-added-company';
import Home_categories from '../../../components/timebook/home_features/home_categories';
import ServicesHome from '../../../components/timebook/home_features/services_home';
import ServicesOff from '../../../components/timebook/home_features/services-off';
import ServicesPopular from '../../../components/timebook/home_features/services-popular';

// rendering main return ----------------------------------------------------------------------------
export default function HomeTab({navigation}) {
  const {isConnected} = useInternetConnection();
  const [refreshing, setRefreshing] = useState(false);
  const colors = useSelector(state => state.theme.theme);

  const {banner} = useHomeData();

  useEffect(() => {
    if (!isConnected) {
      Alert.alert(
        'No Internet Connection',
        'Please check your internet connection and try again.',
        [{text: 'OK'}],
        {cancelable: false},
      );
    }
  }, [isConnected]);

  // refresh datas
  const onRefresh = async () => {
    setRefreshing(true);
    try {
    } catch (error) {
      setRefreshing(false);
      return error;
    } finally {
      setRefreshing(false);
    }
  };
  const MainBody = (
    <>
      <View style={[styles.ph24]}>
        <SearchBar />
      </View>
      <Spacer height={24} />
      <View style={[styles.ph20]}>
        <SubHeader
          title1={'Санал болгох үйлчилгээ'}
          title2={'Бүх хямдрал харах'}
          lastIcon={<Sale />}
        />
        <Banner banner={banner} />
      </View>
      <Spacer height={24} />
      <RecentlyAddedCompanies />
      <Spacer height={12} />
      <Home_categories />
      <Spacer height={24} />
      <ServicesHome />
      <Spacer height={24} />
      <ServicesOff />
      <Spacer height={24} />
      <ServicesPopular />
    </>
  );
  // main render
  return (
    <CSafeAreaView style={[styles.flex, {backgroundColor: colors.white}]}>
      <TopHeader />
      <FlatList
        style={[{backgroundColor: colors.white}]}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={MainBody}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </CSafeAreaView>
  );
}
