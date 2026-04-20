import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {useSelector} from 'react-redux';
import CText from '../../../common/CText';
import {styles} from '../../../../themes';
import Spacer from '../../../../common/spacer';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../../../common/constants';
import {Map_Pin_gray, Star} from '../../../../assets/svgs';

const ServicesCard = ({onPress, item, index}) => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <TouchableOpacity onPress={onPress} style={[localStyles.container]}>
      <FastImage
        style={localStyles.imageStyles}
        source={require('../../../../assets/image/salon1.png')}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={[localStyles.infoContainer]}>
        <View style={[styles.rowSpaceBetween]}>
          <CText color={colors.gray950} type={'m16'}>
            Байгууллагын нэр
          </CText>
          <CText color={colors.gray600} type={'m12'}>
            2 км
          </CText>
        </View>
        <Spacer height={8} />
        <View style={[styles.rowStart]}>
          <View style={[styles.mr5]}>
            <Map_Pin_gray />
          </View>
          <CText color={colors.gray600} type={'m14'}>
            Сүхбаатар, Улаанбаатар
          </CText>
        </View>
        <Spacer height={8} />
        <View style={[styles.rowStart]}>
          <View style={[styles.mr5]}>
            <Star />
          </View>
          <CText color={colors.gray600} type={'m14'}>
            4.7 (312)
          </CText>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ServicesCard;

const localStyles = StyleSheet.create({
  imageStyles: {
    width: moderateScale(90),
    height: moderateScale(90),
    borderRadius: moderateScale(10),
  },
  container: {
    ...styles.p12,
    borderRadius: moderateScale(10),
    ...styles.rowStart,
    backgroundColor: 'white',

    // ✅ Shadow (Figma: 0 4 80, 8%)
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 20, // blur 80 → 40
    elevation: 10, // Android
  },
  infoContainer: {
    ...styles.pl16,
    ...styles.pv8,
    ...styles.flex,
  },
});
