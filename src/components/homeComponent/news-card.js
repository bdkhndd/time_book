import {StyleSheet, View, FlatList} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import CardNews from '../card/CardNews';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';

const NewsCard = ({news}) => {
  const navigation = useNavigation();
  const {data, error, loading} = news;

  const handlePressNews = item => {
    navigation.navigate(StackNav.NewsDetail, {news: item});
  };
  const renderItems = ({item}) => {
    return <CardNews itm={item} onPressCard={() => handlePressNews(item)} />;
  };

  const handlePressSeeAll = () => {
    navigation.navigate(StackNav.NewsList);
  };
  return (
    <>
      {data?.length > 0 && !error && loading == false && (
        <View style={[localStyles.container]}>
          <View style={[styles.ph16]}>
            <SubHeader
              title1={'Мэдээ мэдээлэл'}
              title2={'Бүгд'}
              type1={'r12'}
              onPressSeeAll={handlePressSeeAll}
            />
          </View>
          <FlatList
            data={data}
            renderItem={renderItems}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            horizontal
            contentContainerStyle={[styles.pt12, styles.ph16]}
          />
        </View>
      )}
    </>
  );
};

export default NewsCard;

const localStyles = StyleSheet.create({
  container: {
    ...styles.pb16,
  },
  itemStyle: {
    ...styles.pv12,
    ...styles.mr8,
    ...styles.flexCenter,
    borderRadius: moderateScale(12),
    width: moderateScale(80),
    height: moderateScale(112),
  },
});
