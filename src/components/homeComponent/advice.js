import {StyleSheet, View, FlatList} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import AdviceCard from '../card/advice-card';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';

const Advice = ({advice, onPressSeeAll}) => {
  const navigation = useNavigation();
  const {data, empty} = advice;

  const handlePressCard = item => {
    navigation.navigate(StackNav.AdviceDetail, item);
  };
  const renderItems = ({item, index}) => {
    return <AdviceCard itm={item} onPressCard={() => handlePressCard(item)} />;
  };
  return (
    <View style={[localStyles.container]}>
      <View style={[styles.ph16]}>
        <SubHeader
          title1={'Зөвлөгөө'}
          title2={'Бүгд'}
          type1={'r12'}
          onPressSeeAll={onPressSeeAll}
        />
      </View>
      {!empty && (
        <FlatList
          data={data}
          renderItem={renderItems}
          keyExtractor={(item, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
          horizontal
          contentContainerStyle={[styles.ph16, styles.pt12]}
        />
      )}
    </View>
  );
};

export default Advice;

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
