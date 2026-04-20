import {StyleSheet, View} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {styles} from '../../themes';
import {FlatList} from 'react-native';
import {raw} from '../../common/test';
import {moderateScale} from '../../common/constants';
import ColumnCard from '../card/column-card';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';

const RawMaterial = ({data}) => {
  const navigation = useNavigation();

  const onHandleSeeAll = () => {
    navigation.navigate(StackNav.RawMaterialScreen);
  };
  const renderItems = ({item, index}) => {
    return <ColumnCard itm={item} index={index} />;
  };

  return (
    <View style={[localStyles.container]}>
      <View style={[styles.ph16]}>
        <SubHeader
          title1={'Түүхий эдийн ханш'}
          title2={'Бүгд'}
          type1={'r12'}
          onPressSeeAll={onHandleSeeAll}
        />
      </View>
      <FlatList
        data={data}
        renderItem={renderItems}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        horizontal
        contentContainerStyle={[styles.ph16, styles.pt12, styles.pb20]}
      />
    </View>
  );
};

export default RawMaterial;

const localStyles = StyleSheet.create({
  container: {
    ...styles.pt16,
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
