// Library Imports
import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';

// Redux
import {commonColor, styles} from '../../../../themes';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {CHeader} from '../../../../components/common/CHeader';
import {useSelector} from 'react-redux';
import Spacer from '../../../../common/spacer';
import CustomDropDown from '../../../../components/common/CDropDown';
import {moderateScale} from '../../../../common/constants';
import FastImage from 'react-native-fast-image';
import CText from '../../../../components/common/CText';
import {PhoneCall, Star1} from '../../../../assets/svgs';
import CustomButton from '../../../../components/common/CustomButton';

export default function TourDetail({navigation}) {
  const colors = useSelector(state => state.theme.theme);

  const handlePressCreateTour = () => {
    console.log('nemegdlee');
  };

  //tour title

  const renderTourHeader = (
    <View>
      <View style={[styles.rowSpaceBetween]}>
        <CText
          type={'s18'}
          fontWeight={'600'}
          color={colors.gray950}
          lineHeight={28}>
          Морин аялал
        </CText>
        <CText
          type={'s18'}
          fontWeight={'600'}
          color={colors.gray950}
          lineHeight={28}>
          50000₮
        </CText>
      </View>
      <Spacer height={8} />
      <View style={[styles.rowSpaceBetween]}>
        <View style={[styles.rowStart]}>
          <FastImage
            style={localStyles.ProfileImage}
            source={require('../../../../assets/image/deel.jpeg')}
          />
          <CText
            type={'s14'}
            fontWeight={'600'}
            color={colors.gray950}
            lineHeight={20}>
            Д. Цэцэгсүрэн
          </CText>
        </View>
        <View style={[localStyles.meta]}>
          <View style={[styles.mr6]}>
            <CText
              color={colors.black}
              lineHeight={20}
              fontWeight={'700'}
              type={'B14'}>
              4.8
            </CText>
          </View>
          <Star1 />
        </View>
      </View>
      <Spacer height={8} />
      <View style={[styles.rowSpaceBetween]}>
        <CText color={colors.gray500} fontWeight={'500'} type={'m12'}>
          2024.08.24 • Архангай аймаг
        </CText>
      </View>
    </View>
  );

  //render inputs
  const headerComponent = (
    <View style={[styles.p16]}>
      <Spacer height={8} />
      <FastImage
        style={localStyles.ImageStyle}
        // source={{
        //   uri: require('../../../assets/image/deel.jpeg'),
        //   headers: {Authorization: 'someAuthToken'},
        //   priority: FastImage.priority.normal,
        // }}
        source={require('../../../../assets/image/deel.jpeg')}
      />
      <Spacer height={16} />
      {renderTourHeader}
      <Spacer height={16} />
      <View>
        <CText
          color={colors.gray700}
          fontWeight={'400'}
          lineHeight={20}
          type={'r14'}>
          Байгалийн давагдашгүй хүчин зүйл, байгаль цаг агаарын хүндрэлтэй үед
          хамгийн их өртдөг бүлэг бол хөдөөгийн малчид байдаг. Өнгөрсөн жил
          гэхэд зудын гамшгийн улмаас олон малчин өрх амьжиргааны эх үүсвэр
          болсон малаа алдаж, малчид өөрсдөө эрүүл мэнд, сэтгэл санаагаар
          хохирч, эрсдэлд өртөж байсан.
        </CText>
      </View>
      <Spacer height={40} />
      <CustomButton
        backgroundColor={colors.green500}
        title={'Холбоо барих'}
        textColor={colors.white}
        type={'s16'}
        frontIcon={<PhoneCall />}
        containerStyle={[localStyles.buttonContainerStyle]}
        onPressButton={handlePressCreateTour}
      />
    </View>
  );
  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Үйлчилгээ нэмэх'} />
      <FlatList
        style={[{backgroundColor: colors.gray50}]}
        ListHeaderComponent={<>{headerComponent}</>}
      />
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  inputContainerStyle: {
    backgroundColor: 'white',
    borderRadius: 8,
  },

  ImageStyle: {
    height: moderateScale(200),
    borderRadius: moderateScale(16),
  },
  ProfileImage: {
    width: moderateScale(48),
    height: moderateScale(48),
    borderRadius: moderateScale(999),
    ...styles.mr8,
  },
  meta: {
    ...styles.pv6,
    ...styles.ph10,
    ...styles.rowStart,
    borderRadius: moderateScale(8),
    backgroundColor: commonColor.white,
  },
  buttonContainerStyle: {
    height: moderateScale(48),
  },
});
