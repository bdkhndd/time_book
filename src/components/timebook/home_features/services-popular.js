import {FlatList, View} from 'react-native';
import React from 'react';
import SubHeader from '../../SubHeader';
import Spacer from '../../../common/spacer';
import {moderateScale} from '../../../common/constants';
import ServicesCardVertical from '../cards/home/services-card-vertical';
import {styles} from '../../../themes';

const ServicesPopular = () => {
  const renderItems = () => {
    return <ServicesCardVertical />;
  };
  return (
    <View style={[{paddingBottom: moderateScale(24)}]}>
      <View style={[styles.ph24]}>
        <SubHeader
          title1={'Хамгийн алдартай '}
          title2={'Бүгд'}
          chevronRight={true}
          insideText={'(10 байгууллага)'}
        />
      </View>
      <Spacer height={24} />
      <FlatList
        data={[1, 2, 3, 2, 3, 4, 4, 5, 6, 6]}
        renderItem={renderItems}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        horizontal
        contentContainerStyle={[styles.ph24]}
      />
    </View>
  );
};

export default ServicesPopular;
