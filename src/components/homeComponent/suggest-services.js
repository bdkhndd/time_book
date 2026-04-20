import {StyleSheet, View, FlatList, TouchableOpacity} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {commonColor, styles} from '../../themes';
import CText from '../common/CText';
import {moderateScale} from '../../common/constants';
import {sServices, sServicesOnHome} from '../../utils/shortDate';
import {useNavigation} from '@react-navigation/native';

const SuggestsServices = ({services, onPressSeeAll}) => {
  const navigation = useNavigation();
  const {data, error, loading} = services;

  const renderItems = ({item, index}) => {
    const {service_name, service_type} = item;
    const handlePressItems = route => {
      navigation.navigate(route);
    };

    return (
      <TouchableOpacity
        key={index}
        onPress={() => handlePressItems(sServices(service_type, false))}
        style={[localStyles.itemStyle, {backgroundColor: commonColor.white}]}>
        <View style={[styles.ph16, styles.pb10]}>
          {sServicesOnHome(service_type, true)}
        </View>
        <View
          style={{
            height: moderateScale(32),
            width: moderateScale(80),
          }}>
          <CText numberOfLines={2} align={'center'} type={'r12'}>
            {service_name}
          </CText>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <>
      {data.length > 0 && loading == false && !error && (
        <View style={[localStyles.container]}>
          <View style={[styles.ph16]}>
            <SubHeader
              title1={'Санал болгох үйлчилгээ'}
              title2={'Бүгд'}
              type1={'r12'}
              onPressSeeAll={onPressSeeAll}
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
      )}
    </>
  );
};

export default SuggestsServices;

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
