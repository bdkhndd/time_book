import {
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import CText from '../../../components/common/CText';
import {styles} from '../../../themes';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import CEmpty from '../../../components/common/CEmpty';
import {Calendar_news, Frame01, SearchGray} from '../../../assets/svgs';
import {NewsSheet} from '../../../components/models/CModalsSheet';
import {useGetNewsList} from '../../../api/home';
import CardNews from '../../../components/card/CardNews';
import {StackNav} from '../../../navigation/NavigationKeys';
import {moderateScale} from '../../../common/constants';
import Spacer from '../../../common/spacer';
import {useGetDirectory} from '../../../api';
import SearchNewsModal from '../../../components/models/search-news-modal';
import {useBoolean} from '../../../hook/useBoolean';
import CustomTab from '../../../components/models/CustomTab';
const NewsListDetail = ({navigation}) => {
  const optionsToggle = useBoolean();
  const [refreshing, setRefreshing] = useState(false);
  const [dates, setDates] = useState();

  const actionSheetRef = useRef(null);
  const colors = useSelector(state => state.theme.theme);
  const {news, newsLoading, newsError, newsFetcher} = useGetNewsList(dates);
  const {directory, directoryError, directoryLoading, directoryFetcher} =
    useGetDirectory('/NEWS_CATEGORY');

  // updated item on all added all tab
  const updatedCatt = [
    {
      id: 1999,
      directory_type_name: 'NEWS_CATEGORY',
      directory_name: 'Бүгд',
      deleted: 0,
    },
    ...directory.map(item => ({
      ...item,
      named_category: item.directory_name,
    })),
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await newsFetcher();
      await directoryFetcher();
    } catch (error) {
      return;
    } finally {
      setRefreshing(false);
    }
  };
  const onHandleSearchNews = () => {
    optionsToggle.onToggle();
  };
  //   navigation to detail
  const handlePressNewsDetail = item => {
    navigation.navigate(StackNav.NewsDetail, {news: item});
  };
  const handlePressRightIcon = item => {
    actionSheetRef.current?.show();
  };

  // render top highlight news
  const renderItems = ({item, index}) => {
    return (
      <CardNews
        itm={item}
        onPressCard={() => handlePressNewsDetail(item)}
        index={index}
      />
    );
  };

  // render body container
  const renderBody = (
    <FlatList
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <>
          <View style={[{backgroundColor: colors.white}]}>
            <TouchableOpacity
              onPress={onHandleSearchNews}
              style={[localStyles.search, {backgroundColor: colors.gray100}]}>
              <View style={[styles.ph20, styles.pv12, styles.rowStart]}>
                <SearchGray />
                <CText
                  style={[styles.ml10]}
                  color={colors.gray500}
                  fontWeight={'400'}
                  lineHeight={24}
                  type={'r16'}>
                  Мэдээлэл хайх
                </CText>
              </View>
            </TouchableOpacity>
            <Spacer height={16} />
          </View>
          <Spacer height={16} />
          <FlatList
            data={news}
            renderItem={renderItems}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            horizontal
            contentContainerStyle={styles.ph16}
          />
        </>
      }
      ListFooterComponent={
        <>
          {directoryLoading == false &&
            !directoryError &&
            directory.length > 0 && (
              <CustomTab
                tabs_route={updatedCatt}
                filterByDate={dates}
                end={dates?.endDate}
                start={dates?.startDate}
              />
            )}
        </>
      }
    />
  );

  return (
    <CSafeAreaView style={[localStyles.root, {backgroundColor: colors.gray50}]}>
      <View style={[styles.flex, {backgroundColor: colors.gray50}]}>
        <CHeader
          border_width={0}
          total={'Мэдээ мэдээлэл'}
          rightIcon={<Calendar_news />}
          onPressRightIcon={handlePressRightIcon}
        />
        {renderBody}
      </View>
      <NewsSheet SheetRef={actionSheetRef} onDates={setDates} />
      <SearchNewsModal
        onPressCloseCreateModal={optionsToggle.onFalse}
        visible={optionsToggle.value}
      />
    </CSafeAreaView>
  );
};

export default NewsListDetail;

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
  categoryButton: {
    ...styles.ph12,
    ...styles.pv6,
    ...styles.mr5,
    borderRadius: moderateScale(8),
  },
  search: {
    ...styles.mh16,
    borderRadius: moderateScale(999),
  },
});
