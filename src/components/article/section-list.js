import {FlatList, StyleSheet} from 'react-native';
import React from 'react';
import {useGetArticle} from '../../api/home';
import {styles} from '../../themes';
import ArticleCard from './article-card';

const SectionList = ({id, initialIndex, ref}) => {
  const {article, articleError, articleFetcher, articleLoading} =
    useGetArticle(id);
  const renderPagingTabs = ({item, index}) => {
    return <ArticleCard itm={item} />;
  };
  return (
    <FlatList
      ref={ref}
      data={article}
      renderItem={renderPagingTabs}
      nestedScrollEnabled
      initialScrollIndex={initialIndex}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[localStyles.contentStyles]}
    />
  );
};

export default SectionList;

const localStyles = StyleSheet.create({
  contentStyles: {
    ...styles.ph16,
  },
});
