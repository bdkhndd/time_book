// Library Imports
import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';

// Redux
import {useSelector} from 'react-redux';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {CHeader} from '../../../../components/common/CHeader';
import {sos_data} from '../../../../common/test';
import {styles} from '../../../../themes';
import CText from '../../../../components/common/CText';
import Spacer from '../../../../common/spacer';
import {Location, Telephone} from '../../../../assets/svgs';
import {moderateScale} from '../../../../common/constants';
import FastImage from 'react-native-fast-image';
import CustomButton from '../../../../components/common/CustomButton';

export default function GovermentDetail({navigation}) {
  const colors = useSelector(state => state.theme.theme);

  // navigation to survey detail questions
  const handlePressGetService = () => {
    console.log('asdasd');
  };

  const renderListheader = (
    <>
      <View style={[localStyles.infoStyle]}>
        <Spacer height={6} />
        <CText color={colors.gray950} lineHeight={24} type={'m16'}>
          Мал тооллогын лавлагаа (иргэн)
        </CText>
        <Spacer height={12} />
        <CText
          color={colors.gray900}
          lineHeight={20}
          fontWeight={'400'}
          type={'r14'}>
          Малын А дансны лавлагаа нь сүүлийн оны мал тооллогоор таны эзэмшилд
          тоологдсон таван хошуу малын дэлгэрэнгүй тоо мэдээллийг өмнөх жилийн
          мал тооллогоос хойш орсон өөрчлөлтийн хамт харуулдаг лавлагаа юм.
          Тухайн иргэний бүх малыг хонин толгойд шилжүүлсэн тоо болон жилд олж
          болох малын ашиг шимийн орлогын тооцооллоор баяжуулсан байдаг.
        </CText>
        <Spacer height={6} />
      </View>
      <Spacer height={12} />
      <CText>Үйлчилгээ үзүүлэгч байгууллага</CText>
      <Spacer height={12} />
      <View style={[styles.pv8, styles.ph12]}>
        <View style={[localStyles.section]}>
          <View
            style={[
              localStyles.svgContainer,
              {
                backgroundColor: colors.gray50,
              },
            ]}>
            <FastImage
              style={localStyles.imageStyle}
              source={require('../../../../assets/image/Org-Image.png')}
            />
          </View>
          <CText color={colors.gray950} type={'m12'}>
            Үндэсний статистикийн хороо
          </CText>
        </View>

        <Spacer height={12} />
        <View style={[localStyles.section]}>
          <View
            style={[
              localStyles.svgContainer,
              {
                backgroundColor: colors.gray50,
              },
            ]}>
            <Telephone />
          </View>
          <CText color={colors.gray950} type={'m12'}>
            7014-1212
          </CText>
        </View>
        <Spacer height={12} />
        <View style={[localStyles.section]}>
          <View
            style={[
              localStyles.svgContainer,
              {
                backgroundColor: colors.gray50,
              },
            ]}>
            <Location />
          </View>
          <CText color={colors.gray950} type={'m12'}>
            Бага тойруу 44, Засгийн газрын 3-р байр
          </CText>
        </View>
      </View>
      <Spacer height={12} />
      <CText color={colors.gray600} type={'r12'} fontWeight={'400'}>
        Үндэсний статистикийн хороо
      </CText>
      <Spacer height={12} />
      <CText color={colors.gray950} type={'m12'}>
        Энэхүү үйлчилгээнд баримт бичиг шаардаагүй байна.
      </CText>
      <Spacer height={12} />
    </>
  );
  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Дэлгэрэнгүй'} />
      <FlatList
        data={sos_data}
        style={[styles.ph16, styles.pt12, {backgroundColor: colors.white}]}
        ListHeaderComponent={renderListheader}
      />
      <View style={[styles.p16]}>
        <CustomButton
          backgroundColor={colors.primary700}
          title={'Үйлчилгээ авах'}
          textColor={colors.white}
          type={'s16'}
          containerStyle={[localStyles.buttonContainerStyle]}
          onPressButton={handlePressGetService}
        />
      </View>
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  infoStyle: {
    ...styles.ph16,
  },
  section: {
    ...styles.rowStart,
  },
  svgContainer: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(6),
    ...styles.center,
    ...styles.mr10,
  },
  imageStyle: {
    height: moderateScale(24),
    width: moderateScale(24),
    borderRadius: moderateScale(999),
  },
  buttonContainerStyle: {
    height: moderateScale(48),
  },
});
