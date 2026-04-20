import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import FastImage from 'react-native-fast-image';
import {formatCurrency, formatPrice} from '../../utils/formatTime';
import CText from '../common/CText';
import {commonColor, styles} from '../../themes';
import {deviceWidth, moderateScale} from '../../common/constants';
import variables from '../../constans/variables';
import Spacer from '../../common/spacer';
import {Pin} from '../../assets/svgs';
import {useSelector} from 'react-redux';

const AdsCard = ({data, onPress}) => {
  const {title, Aimag, District, images, sale_price, description, id, ref_id} =
    data;
  const [isLoading, setIsLoading] = useState(true);
  const colors = useSelector(state => state.theme.theme);

  const handleImageLoadStart = () => {
    setIsLoading(true);
  };

  const handleImageLoadEnd = () => {
    setIsLoading(false);
  };

  const handleImageError = () => {
    setIsLoading(false);
  };
  return (
    <TouchableOpacity
      onPress={() => onPress(id, ref_id)}
      style={localStyles.container}>
      <View
        style={[
          localStyles.imageContainer,
          {
            backgroundColor: colors.gray50,
          },
        ]}>
        {isLoading && (
          <ActivityIndicator
            size="large"
            color={colors.gray200}
            style={localStyles.loader}
          />
        )}
        <FastImage
          style={localStyles.swiperImageStyle}
          source={{
            uri: `${variables.IMAGE_BAZAAR}${images[0]}`,
            headers: {Authorization: 'someAuthToken'},
            priority: FastImage.priority.normal,
          }}
          onLoadStart={handleImageLoadStart} // Trigger loader on load start
          onLoadEnd={handleImageLoadEnd} // Hide loader when image loads
          onError={handleImageError}
        />
      </View>
      <Spacer height={12} />

      <View style={[localStyles.itemTextContainer]}>
        <View style={[styles.rowSpaceBetween, styles.flex]}>
          <CText
            color={commonColor.gray950}
            type={'s18'}
            fontWeight={'600'}
            lineHeight={28}>
            {formatPrice(sale_price)}
          </CText>
          <View style={[styles.rowEnd]}>
            <View style={[{paddingLeft: 4}]}>
              <Pin width={16} height={16} />
            </View>
            <CText fontWeight={'400'} color={commonColor.gray500} type={'r12'}>
              {Aimag?.aimag_name},{' '}
            </CText>
            <CText fontWeight={'400'} color={commonColor.gray500} type={'r12'}>
              {District?.district_name}
            </CText>
          </View>
        </View>
        <View style={[styles.pt4]}>
          <CText
            numberOfLines={4}
            lineHeight={20}
            color={commonColor.gray900}
            type={'m14'}>
            {title}
          </CText>
        </View>
        <CText
          numberOfLines={1}
          fontWeight={'400'}
          color={commonColor.gray500}
          type={'r12'}>
          {description}
        </CText>
      </View>
    </TouchableOpacity>
  );
};

export default AdsCard;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
    ...styles.ph16,
  },
  swiperImageStyle: {
    height: moderateScale(220),
    borderRadius: moderateScale(16),
  },
  imageContainer: {
    width: deviceWidth - moderateScale(32),
    borderRadius: moderateScale(16),
  },
  itemTextContainer: {
    ...styles.flex,
    width: deviceWidth - moderateScale(32),
  },
  loader: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -20}, {translateY: -20}],
  },
});
