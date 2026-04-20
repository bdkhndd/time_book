import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import {styles} from '../../../themes';
import SubHeader from '../../SubHeader';
import {service_data} from '../../../common/test';
import {moderateScale} from '../../../common/constants';
import {useSelector} from 'react-redux';
import Spacer from '../../../common/spacer';

const Home_categories = () => {
  const colors = useSelector(state => state.theme.theme);

  const renderItem = () => {
    return (
      <TouchableOpacity style={[localStyles.itemContainer]}>
        <CText type={'m12'} color={colors.gray600}>
          Үсний салон
        </CText>
      </TouchableOpacity>
    );
  };
  return (
    <View style={[localStyles.container]}>
      <View style={[styles.ph20]}>
        <SubHeader title1={'Үйлчилгээ'} chevronRight={false} />
      </View>
      <Spacer height={15} />
      <FlatList
        data={service_data}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[styles.ph20, styles.pv6]}
      />
    </View>
  );
};

export default Home_categories;

const localStyles = StyleSheet.create({
  container: {
    // ...styles.ph20,
  },
  itemContainer: {
    ...styles.ph10,
    ...styles.pv12,
    ...styles.mr8,
    backgroundColor: 'white',
    borderRadius: moderateScale(8),
    // ✅ Shadow (Figma: 0 4 80, 8%)
    shadowColor: '#000',
    shadowOffset: {width: 0.22, height: 0.22},
    shadowOpacity: 0.08,
    shadowRadius: 4, // blur 80 → 40
    elevation: 10, // Android
  },
});
