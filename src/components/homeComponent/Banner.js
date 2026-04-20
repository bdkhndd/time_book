import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';

// dependencies
import Carousel, {Pagination} from 'react-native-snap-carousel';
import {deviceWidth, getHeight, moderateScale} from '../../common/constants';
import {commonColor, styles} from '../../themes';
import FastImage from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import CText from '../common/CText';
import {useSelector} from 'react-redux';
import CustomButton from '../common/CustomButton';

const Banner = ({banner}) => {
  const {data, error, loading} = banner;
  const [activeIndex, setActiveIndex] = useState(0);
  const colors = useSelector(state => state.theme.theme);

  const renderItem = ({item, index}) => {
    return (
      <View key={index} style={[styles.flexCenter, styles.pt12]}>
        <View>
          <FastImage
            style={localStyles.swiperImageStyle}
            source={require('../../assets/image/salon.png')}
            resizeMode={FastImage.resizeMode.cover}
          />
          <LinearGradient
            colors={[
              'rgba(35, 90, 255, 0.4)',
              'rgba(35, 90, 255, 0.3)',
              'rgba(35, 90, 255, 0)',
            ]}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 0,
              width: '85%',
              borderRadius: moderateScale(10),
            }}
          />
          <View style={[{position: 'absolute', top: 15, left: 15}]}>
            <CText
              fontWeight={'800'}
              lineHeight={20}
              type={'b16'}
              color={colors.white}>
              Wella Salon
            </CText>
            <CText
              lineHeight={35}
              fontWeight={'800'}
              type={'b28'}
              color={colors.white}>
              20% хямдрал
            </CText>
            <CText type={'r12'} fontWeight={'400'} color={colors.white}>
              09-10 цаг хүртэл бүх үс засалт
            </CText>
          </View>
          <View style={[{position: 'absolute', bottom: 19, left: 15}]}>
            <CustomButton
              title={'Цаг захиалах'}
              textColor={colors.gray950}
              width={moderateScale(99)}
              backgroundColor={colors.white}
              containerStyle={{height: moderateScale(32)}}
              type={'m12'}
            />
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.flexCenter]}>
      {!error && loading == false && (
        <>
          <Carousel
            data={[1, 2]}
            renderItem={renderItem}
            sliderWidth={deviceWidth} // Adjust width as needed
            itemWidth={deviceWidth} // Adjust width as needed
            loop={true}
            autoplay={true}
            autoplayInterval={10000}
            onSnapToItem={index => setActiveIndex(index)}
            activeSlideAlignment={'start'}
          />
          <View style={localStyles.viewContainerStylePagintaion}>
            <Pagination
              dotsLength={data?.length}
              activeDotIndex={activeIndex}
              containerStyle={localStyles.paginationContainer}
              dotContainerStyle={localStyles.sliderPaginationDotContainer}
              dotStyle={localStyles.paginationDot}
              inactiveDotOpacity={0.3}
              inactiveDotScale={1}
            />
          </View>
        </>
      )}
    </View>
  );
};
const localStyles = StyleSheet.create({
  swiperImageStyle: {
    width: deviceWidth - moderateScale(39),
    height: getHeight(170),
    borderRadius: moderateScale(10),
  },

  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: moderateScale(5),
    backgroundColor: commonColor.white,
  },
  sliderPaginationDotContainer: {
    ...styles.center,
    marginHorizontal: 1,
  },
  paginationContainer: {
    ...styles.center,
    paddingHorizontal: 4,
    paddingVertical: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
    borderRadius: moderateScale(999),
    bottom: 8,
  },

  viewContainerStylePagintaion: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
});
export default Banner;
