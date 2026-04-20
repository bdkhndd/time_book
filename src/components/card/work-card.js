import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import {useSelector} from 'react-redux';
import CDivider from '../common/CDivider';
import {Pin} from '../../assets/svgs';
import Spacer from '../../common/spacer';
import {
  fLogoMain,
  formatNumberPrice,
  fToMnNowDate,
} from '../../utils/formatTime';
import FastImage from 'react-native-fast-image';
import variables from '../../constans/variables';

const WorkCard = ({data, onPressCard}) => {
  const colors = useSelector(state => state.theme.theme);
  const {title, Aimag, District, created_date, icon, sale_price, Customer} =
    data;

  return (
    <TouchableOpacity
      onPress={onPressCard}
      style={[localStyles.container, {backgroundColor: colors.white}]}>
      <View style={[styles.rowStart, styles.ph16, styles.pt16, styles.pb8]}>
        {icon}
        <FastImage
          style={[
            localStyles.profileImagesStyle,
            {borderColor: colors.gray100},
          ]}
          source={
            Customer?.image
              ? {uri: `${variables.IMAGE_BAZAAR}${Customer?.image}`}
              : fLogoMain()
          }
          resizeMode={FastImage.resizeMode.cover}
        />
        <View style={[styles.flex, styles.ml10]}>
          <CText
            numberOfLines={2}
            lineHeight={20}
            color={colors.gray950}
            fontWeight={'600'}
            type={'s14'}>
            {title}
          </CText>
          <View style={[styles.rowStart]}>
            <CText color={colors.gray500} fontWeight={'400'} type={'r12'}>
              {Customer?.name}
            </CText>
          </View>
        </View>
      </View>

      <View style={[styles.rowStart, styles.ph16]}>
        <Pin />
        <CText
          style={styles.ml5}
          color={colors.gray700}
          fontWeight={'400'}
          type={'r14'}>
          {Aimag?.aimag_name}, {District?.district_name}
        </CText>
      </View>
      <Spacer height={12} />

      <CDivider vertical={false} />
      <Spacer height={12} />

      <View style={[styles.rowSpaceBetween, styles.ph16]}>
        <CText type={'r12'} fontWeight={'400'} color={colors.gray500}>
          {fToMnNowDate(created_date)}
        </CText>
        <CText type={'m14'} lineHeight={20} color={colors.gray950}>
          ₮{formatNumberPrice(sale_price)}
        </CText>
      </View>
      <Spacer height={12} />
    </TouchableOpacity>
  );
};

export default WorkCard;

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: moderateScale(16),
  },
  profileImagesStyle: {
    height: moderateScale(48),
    borderRadius: moderateScale(8),
    width: moderateScale(48),
    borderWidth: moderateScale(1),
  },
});
