import {FlatList, View} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import Spacer from '../../common/spacer';
import {styles} from '../../themes';
import Card from './card';

const SimilarPosts = ({similar}) => {
  const renderCards = ({item, index}) => {
    return <Card item={item} index={index} />;
  };
  return (
    <View>
      <Spacer height={24} />
      <View style={[styles.ph16]}>
        <SubHeader title1={'Төстэй бусад зарууд'} />
      </View>
      <Spacer height={12} />
      <FlatList
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        data={similar}
        horizontal
        renderItem={renderCards}
      />
      <Spacer height={24} />
    </View>
  );
};

export default SimilarPosts;
