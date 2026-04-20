import {StyleSheet, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {Pin} from '../../assets/svgs';
import {styles} from '../../themes';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../common/constants';
import {useSelector} from 'react-redux';
import variables from '../../constans/variables';
import {
  fLogoMain,
  formatNumberPrice,
  fToMnNowDate,
} from '../../utils/formatTime';
import Spacer from '../../common/spacer';
import CDivider from '../common/CDivider';

const JobCard = ({data}) => {
  const colors = useSelector(state => state.theme.theme);
  const {Customer, title, Aimag, District, created_date, sale_price} = data;

  return (
    <View style={[localStyles.container, {backgroundColor: colors.white}]}>
      <Spacer height={24} />
      <View style={[styles.flexCenter]}>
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
        <Spacer height={12} />
        <CText
          align={'center'}
          lineHeight={24}
          fontWeight={'600'}
          color={colors.gray950}
          type={'s16'}>
          {title}
        </CText>
        <CText fontWeight={'400'} color={colors.gray500} type={'r12'}>
          {Customer?.name}
        </CText>
      </View>
      <Spacer height={8} />
      <View style={[styles.rowCenter, styles.pb12]}>
        <Pin />
        <CText
          style={[styles.pl4]}
          fontWeight={'400'}
          color={colors.gray700}
          type={'r14'}
          lineHeight={20}>
          {Aimag?.aimag_name}, {District?.district_name}
        </CText>
      </View>
      <CDivider vertical={false} />
      <View style={[styles.rowSpaceBetween, styles.ph16, styles.pv14]}>
        <CText fontWeight={'400'} color={colors.gray500} type={'r12'}>
          {fToMnNowDate(created_date)}
        </CText>
        <CText color={colors.gray950} type={'m14'} lineHeight={20}>
          ₮{formatNumberPrice(sale_price)}
        </CText>
      </View>
    </View>
  );
};

export default JobCard;

const localStyles = StyleSheet.create({
  container: {
    borderRadius: moderateScale(16),
  },
  profileImagesStyle: {
    height: moderateScale(64),
    borderRadius: moderateScale(8),
    width: moderateScale(64),
    borderWidth: moderateScale(1),
  },
});
