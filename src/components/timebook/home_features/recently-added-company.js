import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import SubHeader from '../../SubHeader';
import {commonColor, styles} from '../../../themes';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../../common/constants';
import Spacer from '../../../common/spacer';
import {useSelector} from 'react-redux';

const RecentlyAddedCompanies = () => {
  const colors = useSelector(state => state.theme.theme);

  const renderCompanies = () => {
    return (
      <TouchableOpacity style={[localStyles.itemContainer]}>
        <FastImage
          style={localStyles.imageStyles}
          source={require('../../../assets/image/Org1.png')}
          resizeMode={FastImage.resizeMode.cover}
        />
        <View>
          <CText type={'m12'} color={colors.gray950}>
            Байгууллагын нэр
          </CText>
          <CText type={'m8'} color={colors.gray600}>
            Сүхбаатар, Улаанбаатар
          </CText>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <>
      <View style={[styles.ph20]}>
        <SubHeader
          title1={'Санал болгох үйлчилгээ'}
          title2={'Бүгд'}
          chevronRight={true}
        />
      </View>
      <FlatList
        data={[1, 2, 3]}
        renderItem={renderCompanies}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.ph20, styles.pv12]}
      />
    </>
  );
};

export default RecentlyAddedCompanies;

const localStyles = StyleSheet.create({
  itemContainer: {
    ...styles.p8,
    ...styles.rowStart,
    borderRadius: 4,
    backgroundColor: commonColor.white,
    ...styles.mr12,
    shadowColor: '#000',
    shadowOffset: {width: 0.22, height: 0.22},
    shadowOpacity: 0.08,
    shadowRadius: 7, // blur 80 → 40
    elevation: 10, // Android
  },
  imageStyles: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: 8,
    ...styles.mr10,
  },
});
