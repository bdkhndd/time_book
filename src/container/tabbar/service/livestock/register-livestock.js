// Library Imports
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';

// Redux
import {useSelector} from 'react-redux';
import {moderateScale} from '../../../../common/constants';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {CHeader} from '../../../../components/common/CHeader';
import {styles} from '../../../../themes';
import CText from '../../../../components/common/CText';
import Spacer from '../../../../common/spacer';
import CustomButton from '../../../../components/common/CustomButton';
import FastImage from 'react-native-fast-image';
import CInput from '../../../../components/common/CInput';

export default function RegisterLiveStock({navigation}) {
  const colors = useSelector(state => state.theme.theme);
  const [state, setState] = useState({
    this_year: {
      key: 1,
      count: 0,
    },
    first: {
      key: 2,
      count: 0,
    },
    second: {
      key: 3,
      count: 0,
    },
    third: {
      key: 4,
      count: 0,
    },
  });
  const handlePressContinue = () => {
    console.log('next');
  };

  //increase count function
  const increaseCount = key => {
    setState(prev => {
      switch (key) {
        case 1:
          return {
            ...prev,
            this_year: {
              ...prev.this_year,
              count: prev.this_year.count + 1,
            },
          };

        case 2:
          return {
            ...prev,
            first: {
              ...prev.first,
              count: prev.first.count + 1,
            },
          };

        case 3:
          return {
            ...prev,
            second: {
              ...prev.second,
              count: prev.second.count + 1,
            },
          };

        case 4:
          return {
            ...prev,
            third: {
              ...prev.third,
              count: prev.third.count + 1,
            },
          };

        default:
          return prev;
      }
    });
  };

  //descrease count function
  const decreaseCount = key => {
    setState(prev => {
      switch (key) {
        case 1:
          return {
            ...prev,
            this_year: {
              ...prev.this_year,
              count: prev.this_year.count != 0 ? prev.this_year.count - 1 : 0,
            },
          };

        case 2:
          return {
            ...prev,
            first: {
              ...prev.first,
              count: prev.first.count != 0 ? prev.first.count - 1 : 0,
            },
          };

        case 3:
          return {
            ...prev,
            second: {
              ...prev.second,
              count: prev.second.count != 0 ? prev.second.count - 1 : 0,
            },
          };

        case 4:
          return {
            ...prev,
            third: {
              ...prev.third,
              count: prev.third.count != 0 ? prev.third.count - 1 : 0,
            },
          };

        default:
          return prev;
      }
    });
  };

  // dynamic component
  const dynamicSection = ({row_name, count, key}) => {
    return (
      <View style={[localStyles.selectionStyle, {borderColor: colors.gray200}]}>
        <CText
          lineHeight={24}
          fontWeight={'400'}
          color={colors.gray900}
          type={'r16'}>
          {row_name}
        </CText>
        <View style={[styles.rowEnd]}>
          <TouchableOpacity
            onPress={() => decreaseCount(key)}
            style={[localStyles.minus, {backgroundColor: colors.primary400}]}>
            <CText fontWeight={'800'} color={colors.white} type={'b14'}>
              -
            </CText>
          </TouchableOpacity>
          <View style={[styles.center, {width: 40}]}>
            <CText
              color={colors.black}
              lineHeight={24}
              fontWeight={'400'}
              type={'r16'}>
              {count}
            </CText>
          </View>
          <TouchableOpacity
            onPress={() => increaseCount(key)}
            style={[localStyles.minus, {backgroundColor: colors.primary400}]}>
            <CText fontWeight={'800'} color={colors.white} type={'b14'}>
              +
            </CText>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  // render list header
  const renderHeader = (
    <>
      <CText fontWeight={'400'} lineHeight={20} type={'r14'}>
        Малын төрөл сонгох
      </CText>
      <Spacer height={8} />
      {dynamicSection({
        row_name: 'Энэ жилийн төл',
        count: state.this_year.count,
        key: state.this_year.key,
      })}
      <Spacer height={8} />
      {dynamicSection({
        row_name: '1',
        count: state.first.count,
        key: state.first.key,
      })}
      <Spacer height={8} />
      {dynamicSection({
        row_name: '2',
        count: state.second.count,
        key: state.second.key,
      })}
      <Spacer height={8} />
      {dynamicSection({
        row_name: '3+',
        count: state.third.count,
        key: state.third.key,
      })}
      <Spacer height={8} />
      <CText fontWeight={'400'} lineHeight={20} type={'r14'}>
        Байршил сонгох
      </CText>
      <Spacer height={6} />
      <FastImage
        style={localStyles.ImageStyle}
        source={require('../../../../assets/image/Map.png')}
      />
      <Spacer height={12} />
      <View>
        <CText fontWeight={'400'} lineHeight={20} type={'r14'}>
          Нэмэлт тайлбар засварлах
        </CText>
        <Spacer height={4} />
        <CInput
          placeHolder={'Тайлбар оруулна уу'}
          // _value={value}
          // _errorText={errors?.email && true}
          autoCapitalize={'none'}
          multiline
          height={80}
          // toGetTextFieldValue={onChange}
          inputBoxStyle={[localStyles.inputBoxStyle]}
          inputContainerStyle={[
            localStyles.inputContainerStyle,
            {
              borderColor: colors.gray200,
            },
          ]}
        />
      </View>
      <Spacer height={40} />
    </>
  );
  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Эр үхэр бүртгэх'} />
      <FlatList
        style={[localStyles.container, {backgroundColor: colors.white}]}
        ListHeaderComponent={renderHeader}
      />

      <View
        style={[
          localStyles.buttonOut,
          {
            borderColor: colors.gray100,
          },
        ]}>
        <CustomButton
          backgroundColor={colors.primary700}
          title={'Үргэлжлүүлэх'}
          textColor={colors.white}
          type={'s16'}
          containerStyle={[localStyles.buttonContainerStyle]}
          onPressButton={handlePressContinue}
        />
      </View>
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  container: {
    ...styles.ph16,
    ...styles.pt12,
  },
  buttonContainerStyle: {
    height: moderateScale(48),
  },
  buttonOut: {
    ...styles.p16,
    borderTopWidth: 1,
  },
  selectionStyle: {
    ...styles.ph16,
    ...styles.pv12,
    ...styles.rowSpaceBetween,
    borderRadius: moderateScale(8),
    borderWidth: moderateScale(1.28),
  },
  minus: {
    height: moderateScale(24),
    width: moderateScale(24),
    ...styles.center,
    borderRadius: moderateScale(4),
  },
  ImageStyle: {
    height: moderateScale(234),
  },
  inputContainerStyle: {
    backgroundColor: 'white',
    borderRadius: 8,
  },
  inputBoxStyle: {},
});
