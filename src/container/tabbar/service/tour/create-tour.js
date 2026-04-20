// Library Imports
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useRef} from 'react';

// Redux
import {styles} from '../../../../themes';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {CHeader} from '../../../../components/common/CHeader';
import {useSelector} from 'react-redux';
import Spacer from '../../../../common/spacer';
import {SurveySheet} from '../../../../components/models/CModalsSheet';
import CustomDropDown from '../../../../components/common/CDropDown';
import CInput from '../../../../components/common/CInput';
import CText from '../../../../components/common/CText';
import {moderateScale} from '../../../../common/constants';
import CustomButton from '../../../../components/common/CustomButton';
import {AddTablet, ImagePlus} from '../../../../assets/svgs';
import FastImage from 'react-native-fast-image';

export default function CreateTour({navigation}) {
  const actionSheetRef = useRef(null);
  const colors = useSelector(state => state.theme.theme);

  const handlePressInputImage = () => {
    console.log('daragd');
    console.log('daragd');
    console.log('daragd');
  };

  const handlePressCreateTour = () => {
    // if (state?.userToken) {
    //   navigation.navigate(StackNav.CreateTour);
    // }

    console.log('nemegdlee');
  };
  const InputImage = () => {
    return (
      <TouchableOpacity
        style={[
          localStyles.inputImageStyle,
          {
            borderColor: colors.gray200,
          },
        ]}
        onPress={handlePressInputImage}>
        <CText
          color={colors.gray600}
          lineHeight={24}
          fontWeight={'400'}
          type={'r16'}>
          Үйлчилгээний зураг оруулах
        </CText>
        <ImagePlus />
      </TouchableOpacity>
    );
  };

  const selectLocation = (
    <View>
      <CText
        color={colors.gray500}
        lineHeight={20}
        fontWeight={'400'}
        type={'r14'}>
        Байршил сонгох
      </CText>
      <Spacer height={6} />
      <FastImage
        style={localStyles.ImageStyle}
        // source={{
        //   uri: require('../../../assets/image/deel.jpeg'),
        //   headers: {Authorization: 'someAuthToken'},
        //   priority: FastImage.priority.normal,
        // }}
        source={require('../../../../assets/image/deel.jpeg')}
      />
    </View>
  );
  //render inputs
  const headerComponent = (
    <View style={[styles.p16, {backgroundColor: colors.white}]}>
      <CustomDropDown
        label={'Үйлчилгээний төрөл'}
        placeholder={'Үйлчилгээний төрөл'}
      />
      <Spacer height={8} />
      <CustomDropDown
        label={'Түрээслэх гэрийн тоо'}
        placeholder={'Түрээслэх гэрийн тоо'}
      />
      <Spacer height={8} />
      <CInput
        placeHolder={'Утасны дугаар оруулна уу'}
        // _value={value}
        // _errorText={errors?.email && true}
        autoCapitalize={'none'}
        // toGetTextFieldValue={onChange}
        label={'Утасны дугаар'}
        inputBoxStyle={[localStyles.inputBoxStyle]}
        inputContainerStyle={[
          localStyles.inputContainerStyle,
          {
            borderColor: colors.gray200,
          },
        ]}
      />
      <Spacer height={8} />
      <CInput
        placeHolder={'80’000 - 240’000 г.м'}
        // _value={value}
        // _errorText={errors?.email && true}
        autoCapitalize={'none'}
        // toGetTextFieldValue={onChange}
        label={'Үйлчилгээний үнэ'}
        inputBoxStyle={[localStyles.inputBoxStyle]}
        inputContainerStyle={[
          localStyles.inputContainerStyle,
          {
            borderColor: colors.gray200,
          },
        ]}
      />
      <Spacer height={8} />
      <CInput
        placeHolder={'Дэлгэрэнгүй тайлбарыг оруулна уу'}
        // _value={value}
        // _errorText={errors?.email && true}
        autoCapitalize={'none'}
        multiline
        height={190}
        // toGetTextFieldValue={onChange}
        label={'Үйлчилгээний тайлбар'}
        inputBoxStyle={[localStyles.inputBoxStyle]}
        inputContainerStyle={[
          localStyles.inputContainerStyle,
          {
            borderColor: colors.gray200,
          },
        ]}
      />
      <Spacer height={8} />
      {InputImage()}
      <Spacer height={8} />
      {selectLocation}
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

      <View style={[styles.p16]}>
        <CustomButton
          backgroundColor={colors.primary700}
          title={'Нэмэх'}
          textColor={colors.white}
          type={'s16'}
          containerStyle={[localStyles.buttonContainerStyle]}
          onPressButton={handlePressCreateTour}
        />
      </View>
      <SurveySheet SheetRef={actionSheetRef} />
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  inputContainerStyle: {
    backgroundColor: 'white',
    borderRadius: 8,
  },
  inputBoxStyle: {},

  inputImageStyle: {
    borderRadius: 8,
    borderWidth: moderateScale(1.28),
    ...styles.ph16,
    ...styles.pv12,
    ...styles.rowSpaceBetween,
  },
  buttonContainerStyle: {
    height: moderateScale(48),
  },
  ImageStyle: {
    height: moderateScale(234),
  },
});
