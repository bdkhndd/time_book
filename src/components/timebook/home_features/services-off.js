import {FlatList, View} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import SubHeader from '../../SubHeader';
import Spacer from '../../../common/spacer';
import {useSelector} from 'react-redux';
import {moderateScale} from '../../../common/constants';
import {Right_Tiny_white} from '../../../assets/svgs';
import ServicesCardVertical from '../cards/home/services-card-vertical';
import {styles} from '../../../themes';

const ServicesOff = () => {
  const colors = useSelector(state => state.theme.theme);

  const renderItems = () => {
    return <ServicesCardVertical />;
  };
  return (
    <View
      style={[
        {backgroundColor: '#3A3A3A', paddingVertical: moderateScale(24)},
      ]}>
      <View style={[styles.ph24]}>
        <SubHeader
          title1={'50% хүртэлх хямдрал зарласан'}
          title2={'Бүгд'}
          titleColors={colors.white}
          seeAllColors={colors.white}
          customIcon={<Right_Tiny_white />}
        />
      </View>
      <Spacer height={24} />
      <FlatList
        data={[1, 2, 3]}
        renderItem={renderItems}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        horizontal
        contentContainerStyle={[styles.ph24]}
      />
    </View>
  );
};

export default ServicesOff;
