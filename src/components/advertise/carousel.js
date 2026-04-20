import {FlatList, View} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {styles} from '../../themes';
import Card from './card';
import Spacer from '../../common/spacer';

const Carousel = ({item, loader}) => {
  const {ref_name, posts} = item;

  const renderCard = ({item, index}) => {
    return <Card item={item} index={index} loader={loader} />;
  };
  return (
    <>
      <View style={[styles.ph16]}>
        <SubHeader title1={ref_name} title2={'Бүгд'} type1={'r12'} />
      </View>
      <Spacer height={12} />
      <FlatList
        data={posts}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        horizontal
        renderItem={renderCard}
      />
    </>
  );
};

export default Carousel;
