import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {deviceWidth, moderateScale} from '../../common/constants';
import {commonColor, styles} from '../../themes';
import CText from '../common/CText';
import {Star} from '../../assets/svgs';
import CUser from '../common/CUser-header';

const AdviceCard = ({itm, onPressCard}) => {
  const {User, created_at, title} = itm;
  return (
    <TouchableOpacity
      onPress={onPressCard}
      style={[localStyles.itemTextContainer]}>
      <CUser
        type={1}
        profile_photo={User?.profile_photo}
        created_at={created_at}
        name={User?.first_name}
      />
      <View style={[styles.flex, styles.pt12]}>
        <View style={[styles.pb8]}>
          <CText
            fontWeight={'600'}
            lineHeight={20}
            color={commonColor.gray950}
            type={'s14'}>
            {title}
          </CText>
        </View>
        <View style={[styles.rowStart, styles.pb16]}>
          <CText
            style={styles.pr5}
            fontWeight={'500'}
            color={commonColor.gray500}
            type={'m12'}>
            Ангилал
          </CText>
          <Star />
          <CText
            style={styles.pl2}
            fontWeight={'500'}
            color={commonColor.gray500}
            type={'m12'}>
            4.5 (48)
          </CText>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default AdviceCard;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
    ...styles.pr8,
  },
  itemTextContainer: {
    ...styles.flex,
    ...styles.mr8,
    ...styles.ph16,
    ...styles.pv16,
    backgroundColor: commonColor.white,
    width: deviceWidth / 2 + moderateScale(80),
    borderRadius: moderateScale(16),
  },
});
