import React, {useState, useRef, useMemo, useEffect} from 'react';
import {View, FlatList, TouchableOpacity, StyleSheet} from 'react-native';
import {deviceHeight, moderateScale} from '../../common/constants';
import CText from '../common/CText';
import {styles} from '../../themes';
import {useSelector} from 'react-redux';
import {useGetNewsAll} from '../../api/home';
import NewsHorizantalCard from '../card/news-horizantal-card';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';
import NewsSkeleton from '../../skeletons/NewsSkeleton';
import {fToMnGetDateFirst, fToMnGetDateLast} from '../../utils/formatTime';
import en from '../../i18n/en';

const CustomTab = ({
  tabs_route,
  content_datas,
  index,
  filterByDate,
  end,
  start,
}) => {
  const colors = useSelector(state => state.theme.theme);
  const navigation = useNavigation();
  const tabListRef = useRef(null);
  const contentListRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);
  const tabs = tabs_route;

  const [data, setData] = useState({
    category_id: '',
    start: start,
    end: end,
  });
  useEffect(() => {
    setData(prevData => ({
      ...prevData,
      start: start || '',
      end: end || '',
    }));
  }, [start, end]);
  const filter = useMemo(() => {
    return {
      filter: [
        {
          field_name: 'news_category_id',
          operation: '=',
          value: data.category_id !== 1999 ? data.category_id.toString() : '',
        },
        start
          ? {
              field_name: 'created_at',
              operation: '>',
              value: `'${fToMnGetDateLast(start)}'`,
            }
          : data?.start
          ? {
              field_name: 'created_at',
              operation: '>',
              value: `'${fToMnGetDateLast(data?.start)}'`,
            }
          : null,
        end
          ? {
              field_name: 'created_at',
              operation: '<',
              value: `'${fToMnGetDateLast(end)}'`,
            }
          : data?.end
          ? {
              field_name: 'created_at',
              operation: '>',
              value: `'${fToMnGetDateLast(data?.end)}'`,
            }
          : null,
      ],
    };
  }, [data?.category_id, start, end]);
  const {newsAll, newsAllLoading, newsAllFetcher, newsAllError} =
    useGetNewsAll(filter);

  const handleTabPress = (index, id) => {
    setActiveTab(index);
    setData(prev => ({
      ...prev,
      category_id: id,
    }));
    try {
      tabListRef.current?.scrollToIndex({
        index,
        animated: true,
      });
    } catch (e) {
      return e;
    }
  };

  const renderTab = ({item, index}) => {
    const {directory_name, id} = item;
    return (
      <>
        <TouchableOpacity
          onPress={() => handleTabPress(index, id)}
          style={[
            localStyles.categoryButton,
            {
              backgroundColor: activeTab == index ? colors.white : null,
            },
          ]}>
          <CText>{directory_name}</CText>
        </TouchableOpacity>
      </>
    );
  };

  const onViewableItemsChanged = useRef(({viewableItems}) => {
    if (viewableItems.length > 0) {
      const {index, item} = viewableItems[0];

      setActiveTab(index);
      setData(prev => ({
        ...prev,
        category_id: item?.id,
      }));
      try {
        tabListRef.current?.scrollToIndex({
          index,
          animated: true,
        });
      } catch (e) {
        return;
      }
    }
  }).current;
  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const handlePressNewsDetail = item => {
    navigation.navigate(StackNav.NewsDetail, {news: item});
  };
  const renderContent = () => (
    <View style={[styles.p16, styles.flex]}>
      {newsAllLoading == false && !newsAllError ? (
        <FlatList
          data={newsAll}
          renderItem={({item}) => (
            <NewsHorizantalCard
              onPressCard={() => handlePressNewsDetail(item)}
              itm={item}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          pagingEnabled
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <NewsSkeleton />
      )}
    </View>
  );

  return (
    <View style={styles.flex}>
      <View style={[styles.ph16, styles.pt16]}>
        <FlatList
          ref={tabListRef}
          data={tabs}
          renderItem={renderTab}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {
        <FlatList
          ref={contentListRef}
          data={tabs}
          renderItem={renderContent}
          keyExtractor={(item, index) => index.toString()}
          scrollEventThrottle={16}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          horizontal
          pagingEnabled
          contentContainerStyle={{height: deviceHeight / 2 + 30}}
          showsHorizontalScrollIndicator={false}
        />
      }
    </View>
  );
};

export default CustomTab;

const localStyles = StyleSheet.create({
  categoryButton: {
    ...styles.ph12,
    ...styles.pv6,
    ...styles.mr5,
    borderRadius: moderateScale(8),
  },
  loader: {
    flex: 1,
  },
});
