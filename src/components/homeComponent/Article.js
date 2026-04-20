import {StyleSheet, View, FlatList} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import CognitionCard from '../card/cognition-card';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';

const Article = ({article, onPress}) => {
  const navigation = useNavigation();
  const {data, error, loading, fetcher} = article;
  const handlePressCard = item => {
    navigation.navigate(StackNav.ArticleDetail, item);
  };
  const renderItems = ({item, index}) => {
    return <CognitionCard itm={item} onPress={() => handlePressCard(item)} />;
  };
  return (
    <>
      {!error && loading == false && (
        <View style={[localStyles.container]}>
          <View style={[styles.ph16]}>
            <SubHeader
              title1={'Нийтлэл'}
              title2={'Бүгд'}
              type1={'r12'}
              onPressSeeAll={onPress}
            />
          </View>
          <FlatList
            data={data}
            renderItem={renderItems}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            horizontal
            contentContainerStyle={[styles.ph16, styles.pt12]}
          />
        </View>
      )}
    </>
  );
};

export default Article;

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
