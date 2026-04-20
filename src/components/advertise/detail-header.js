import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import CText from '../common/CText';
import {formatPrice, isNewPost} from '../../utils/formatTime';
import {deviceWidth, moderateScale} from '../../common/constants';
import {useSelector} from 'react-redux';
import {styles} from '../../themes';
import Spacer from '../../common/spacer';
import {Eye, Pin} from '../../assets/svgs';
import FastImage from 'react-native-fast-image';
import variables from '../../constans/variables';
import CustomButton from '../common/CustomButton';
import ImageViewing from 'react-native-image-viewing';
const DetailHeader = ({detail}) => {
  const colors = useSelector(state => state.theme.theme);

  const {
    title,
    created_date,
    visit_counter,
    sale_price,
    images,
    Aimag,
    District,
  } = detail;

  const [isLoading, setIsLoading] = useState(true);
  const [visible, setVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const openImage = index => {
    setSelectedImage(index);
    setVisible(true);
  };
  const handleImageLoadStart = () => {
    setIsLoading(true);
  };

  const handleImageLoadEnd = () => {
    setIsLoading(false);
  };

  const handleImageError = () => {
    setIsLoading(false);
  };
  const renderImages = ({item, index}) => {
    return (
      <View
        style={[
          localStyles.imageContainer,
          index == 0 && styles.ml16,
          {backgroundColor: colors.gray50},
        ]}>
        {!isLoading && (
          <ActivityIndicator
            size="large"
            color={colors.gray200}
            style={localStyles.loader}
          />
        )}
        <TouchableOpacity onPress={() => openImage(index)}>
          <FastImage
            style={[
              localStyles.swiperImageStyle,
              {
                width:
                  images.length == 1
                    ? deviceWidth - moderateScale(32)
                    : moderateScale(280),
              },
            ]}
            source={{
              uri: `${variables.IMAGE_BAZAAR}${item}`,
              headers: {Authorization: 'someAuthToken'},
              priority: FastImage.priority.normal,
            }}
            onLoadStart={handleImageLoadStart} // Trigger loader on load start
            onLoadEnd={handleImageLoadEnd} // Hide loader when image loads
            onError={handleImageError}
          />
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View style={{backgroundColor: colors.white}}>
      <View style={[styles.ph16]}>
        <View style={[styles.rowStart]}>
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
        <Spacer height={4} />
        <CText
          color={colors.gray950}
          fontWeight={'600'}
          lineHeight={28}
          type={'s18'}>
          {title}
        </CText>
        <Spacer height={4} />
        <View style={[styles.rowSpaceBetween]}>
          <CText color={colors.gray900} lineHeight={24} type={'m16'}>
            {formatPrice(sale_price)}
          </CText>
          <View style={[styles.rowEnd]}>
            <Eye width={16} height={16} />
            <CText
              style={styles.ml5}
              color={colors.gray500}
              fontWeight={'400'}
              type={'r12'}>
              {visit_counter}
            </CText>
          </View>
        </View>
      </View>
      <Spacer height={12} />

      <FlatList
        data={images}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        renderItem={renderImages}
        horizontal
      />
      <Spacer height={12} />
      <CText
        style={styles.ml16}
        color={colors.gray500}
        fontWeight={'400'}
        type={'r12'}>
        {created_date}
      </CText>
      <Spacer height={12} />
      <View style={[styles.ph16]}>
        <CustomButton
          title={`${Aimag.aimag_name}, ${District.district_name}`}
          style={[styles.ml10]}
          frontIcon={<Pin />}
          type={'s14'}
          fontWeight={'600'}
          lineHeight={20}
        />
      </View>
      <Spacer height={8} />
      <ImageViewing
        images={images.map(img => ({uri: `${variables.IMAGE_BAZAAR}${img}`}))}
        imageIndex={selectedImage}
        visible={visible}
        onRequestClose={() => setVisible(false)}
      />
    </View>
  );
};

export default DetailHeader;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
  },
  isNewStyle: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: moderateScale(999),
  },
  swiperImageStyle: {
    height: moderateScale(280),
    borderRadius: moderateScale(16),

    ...styles.mr8,
  },

  imageContainer: {
    height: moderateScale(280),
    borderRadius: moderateScale(16),
    width: moderateScale(280),
    ...styles.mr8,
  },
  loader: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -20}, {translateY: -20}],
  },
});
