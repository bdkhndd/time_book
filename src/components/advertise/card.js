import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import FastImage from 'react-native-fast-image';
import {deviceWidth, moderateScale} from '../../common/constants';
import {commonColor, styles} from '../../themes';
import {Heart} from '../../assets/svgs';
import CText from '../common/CText';
import variables from '../../constans/variables';
import Spacer from '../../common/spacer';
import {formatPrice, isNewPost} from '../../utils/formatTime';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';

const Card = ({item, index, loader}) => {
  const navigation = useNavigation();
  const colors = useSelector(state => state.theme.theme);
  const {title, images, sale_price, description, created_date, id, ref_id} =
    item;

  const handlePress = () => {
    navigation.navigate(StackNav.AdsDetail, {id, ref_id});
  };
  return (
    <TouchableOpacity
      onPress={() => handlePress(id)}
      style={[localStyles.container, index == 0 && styles.ml16]}>
      <View style={localStyles.imageContainer}>
        <FastImage
          style={localStyles.swiperImageStyle}
          source={{
            uri: `${variables.IMAGE_BAZAAR}${images[0]}`,
            headers: {Authorization: 'someAuthToken'},
            priority: FastImage.priority.normal,
          }}
        />
        <TouchableOpacity style={{position: 'absolute', top: 12, right: 12}}>
          <View style={localStyles.date}>
            <Heart />
          </View>
        </TouchableOpacity>

        {isNewPost(created_date) == true && (
          <View
            style={[
              localStyles.isNewStyle,
              {
                backgroundColor: colors.green500,
              },
            ]}>
            <CText
              align={'center'}
              fontWeight={'600'}
              type={'s12'}
              color={colors.white}>
              {'Шинэ'}
            </CText>
          </View>
        )}
      </View>
      <View style={[localStyles.itemTextContainer]}>
        <Spacer height={12} />
        <CText
          numberOfLines={1}
          fontWeight={'600'}
          lineHeight={20}
          color={commonColor.gray950}
          type={'s14'}>
          {title}
          {isNewPost(created_date)}
        </CText>
        <Spacer height={4} />
        <CText
          numberOfLines={1}
          fontWeight={'400'}
          color={commonColor.gray500}
          type={'r12'}>
          {description}
        </CText>
        <Spacer height={4} />
        <View style={[styles.flex]}>
          <CText
            fontWeight={'600'}
            lineHeight={28}
            color={commonColor.gray950}
            type={'s18'}>
            {formatPrice(sale_price)}
          </CText>
        </View>
        <Spacer height={16} />
      </View>
    </TouchableOpacity>
  );
};

export default Card;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
    ...styles.pr8,
  },
  swiperImageStyle: {
    height: moderateScale(160),
    borderTopLeftRadius: moderateScale(16),
    borderTopRightRadius: moderateScale(16),
  },
  imageContainer: {
    width: deviceWidth / 2 + moderateScale(55),
  },
  itemTextContainer: {
    ...styles.flex,
    ...styles.ph16,
    backgroundColor: commonColor.white,
    width: deviceWidth / 2 + moderateScale(55),
    borderBottomRightRadius: moderateScale(16),
    borderBottomLeftRadius: moderateScale(16),
  },
  date: {
    ...styles.p8,
    backgroundColor: commonColor.white,
    borderRadius: moderateScale(100),
  },
  dateBttm: {
    ...styles.ph10,
    ...styles.mt2,
    ...styles.pv5,
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
    borderBottomRightRadius: moderateScale(8),
    borderBottomLeftRadius: moderateScale(8),
  },

  isNewStyle: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: moderateScale(999),
  },
});
