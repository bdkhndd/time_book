import {StyleSheet, View, FlatList} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import EventCard from '../card/EventCard';
import {StackNav} from '../../navigation/NavigationKeys';
import {useNavigation} from '@react-navigation/native';

const Event = ({onPressSeeAll, event}) => {
  const navigation = useNavigation();

  const handlePressCard = item => {
    navigation.navigate(StackNav.EventDetail, item);
  };
  const renderItems = ({item, index}) => {
    return <EventCard onPressEvent={() => handlePressCard(item)} itm={item} />;
  };
  return (
    <View style={[localStyles.container]}>
      <View style={[styles.ph16]}>
        <SubHeader
          title1={'Арга хэмжээ'}
          title2={'Бүгд'}
          type1={'r12'}
          onPressSeeAll={onPressSeeAll}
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

export default Event;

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
