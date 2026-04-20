import {StyleSheet, View} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {styles} from '../../themes';
import {FlatList} from 'react-native';
import {event} from '../../common/test';
import {moderateScale} from '../../common/constants';
import ProductionCard from '../card/Production-card';

const Production = () => {
  const renderItems = ({item, index}) => {
    return <ProductionCard itm={item} />;
  };
  return (
    <View style={[localStyles.container]}>
      <View style={[styles.ph16]}>
        <SubHeader
          title1={'Бараа бүтээгдэхүүн'}
          title2={'Бүгд'}
          type1={'r12'}
        />
      </View>
      <FlatList
        data={event}
        renderItem={renderItems}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        horizontal
        contentContainerStyle={[styles.ph16, styles.pt12]}
      />
    </View>
  );
};

export default Production;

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
