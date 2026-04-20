import {
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useRef, useState} from 'react';
import CText from '../common/CText';
import {styles} from '../../themes';
import {deviceWidth, moderateScale} from '../../common/constants';
import {useSelector} from 'react-redux';
import {useGetArticle} from '../../api/home';
import ArticleCard from './article-card';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';

const AnimationTopTab = ({categories}) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const colors = useSelector(state => state.theme.theme);
  const horizantalScrollRef = useRef(null);
  const verticalScrollRef = useRef(null);
  const [state, setState] = useState(70);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);

  // rest
  const {article, articleError, articleFetcher, articleLoading} = useGetArticle(
    {
      filter:
        state !== 70
          ? [
              {
                field_name: 'category_id',
                operation: '=',
                value: state.toString(),
              },
            ]
          : [],
    },
  );

  //on refresh data
  const onRefresh = async () => {
    setRefreshing(true);

    try {
      await articleFetcher();
    } catch (error) {
      setRefreshing(false);
      return error;
    } finally {
      setRefreshing(false);
    }
  };

  //onchange dircetory
  const onItemPress = (index, id) => {
    if (verticalScrollRef?.current) {
      verticalScrollRef.current?.scrollToIndex({
        animated: true,
        index: index,
        viewPosition: 0,
      });
    }
    if (horizantalScrollRef?.current) {
      horizantalScrollRef.current?.scrollToIndex({
        animated: true,
        index: index,
        viewPosition: 0.5,
      });
      setState(id);
    }
    setSelectedItemIndex(index);
  };

  //render directory items
  const renderItems = ({item, index}) => {
    const {directory_name, id} = item;
    return (
      <TouchableOpacity
        onPress={() => onItemPress(index, id)}
        style={[
          localStyles.categoryButton,
          {backgroundColor: selectedItemIndex == index ? colors.white : null},
        ]}>
        <CText
          lineHeight={20}
          fontWeight={'600'}
          type={'s14'}
          color={selectedItemIndex == index ? colors.gray950 : colors.gray600}>
          {directory_name}
        </CText>
      </TouchableOpacity>
    );
  };

  //navigate to detail
  const handlePressCard = item => {
    navigation.navigate(StackNav.ArticleDetail, item);
  };
  //render cards
  const renderCards = ({item, index}) => {
    return (
      <View style={[{width: deviceWidth}]}>
        <ArticleCard itm={item} onPressCard={() => handlePressCard(item)} />
      </View>
    );
  };

  /// =------------------------------------------------------------------------- main
  return (
    <View>
      <FlatList
        ref={horizantalScrollRef}
        data={categories}
        style={[localStyles.flatListStyle]}
        bounces={false}
        renderItem={renderItems}
        initialNumToRender={20}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={[localStyles.contentStyles]}
        ItemSeparatorComponent={() => {
          <View style={[styles.mr10]} />;
        }}
      />
      {articleLoading == false && article && !articleError && (
        <FlatList
          ref={verticalScrollRef}
          data={categories}
          getItemLayout={(data, index) => ({
            length: deviceWidth,
            offset: deviceWidth * index,
            index,
          })}
          onMomentumScrollEnd={item => {
            const newIndex = Math.floor(
              item.nativeEvent.contentOffset.x / deviceWidth,
            );
            const currentIndex = newIndex > 0 ? newIndex : 0;
            const selectedItem = categories[currentIndex];
            const itemId = selectedItem.id;
            setState(itemId);
            if (horizantalScrollRef.current) {
              horizantalScrollRef.current.scrollToIndex({
                animated: true,
                index: currentIndex,
                viewPosition: 0.5,
              });
            }
            setSelectedItemIndex(currentIndex);
          }}
          renderItem={({item}) => (
            <>
              <FlatList
                keyExtractor={(item, index) => index.toString()}
                data={article}
                renderItem={renderCards}
                ItemSeparatorComponent={() => <View style={[styles.mb16]} />}
                showsVerticalScrollIndicator={false}
              />
            </>
          )}
          nestedScrollEnabled
          horizontal
          keyExtractor={(item, index) => index.toString()}
          pagingEnabled
          initialScrollIndex={selectedItemIndex}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            localStyles.contentStylesBody,
            {
              marginBottom: Math.max(Number(insets.bottom), 15),
            },
          ]}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
};

export default AnimationTopTab;

const localStyles = StyleSheet.create({
  flatListStyle: {
    ...styles.flexGrow1,
  },
  contentStyles: {
    ...styles.ph16,
  },
  contentStylesBody: {
    ...styles.ph16,
    ...styles.mt16,
  },
  categoryButton: {
    ...styles.pv6,
    ...styles.ph12,
    borderRadius: moderateScale(8),
  },
});
