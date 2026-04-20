import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';
import SubHeader from '../../SubHeader';
import {styles} from '../../../themes';
import ServicesCard from '../cards/home/services-card';
import {moderateScale} from '../../../common/constants';
import Spacer from '../../../common/spacer';
import {Building} from '../../../assets/svgs';

const ServicesHome = () => {
  const renderItems = () => {
    return <ServicesCard />;
  };
  const ItemSeparator = () => <View style={localStyles.separator} />;

  return (
    <View style={[localStyles.container]}>
      <SubHeader
        title1={'Танд ойр үсний салон'}
        title2={'Байршил харах'}
        chevronRight={false}
        lastIcon={<Building />}
      />
      <Spacer height={24} />
      <FlatList
        data={[1, 2, 3, 4]}
        renderItem={renderItems}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={ItemSeparator}
      />
    </View>
  );
};

export default ServicesHome;

const localStyles = StyleSheet.create({
  container: {
    ...styles.ph20,
  },
  separator: {
    height: moderateScale(24),
  },
});
