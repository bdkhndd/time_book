import {StyleSheet, View} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import {styles} from '../../../themes';
import Spacer from '../../../common/spacer';
import {moderateScale} from '../../../common/constants';
import {useSelector} from 'react-redux';
import {Lock} from '../../../assets/svgs';
import CInput from '../../common/CInput';

const ScrollInfo = () => {
  const colors = useSelector(state => state.theme.theme);

  const ListFrame = ({label, name}) => {
    return (
      <View style={[{}]}>
        <CText
          style={localStyles.label}
          fontWeight={'600'}
          lineHeight={12}
          type={'s10'}>
          {label}
        </CText>
        <Spacer height={6} />
        <View
          style={[
            localStyles.framestyle,
            {borderColor: colors.gray200, backgroundColor: colors.gray50},
          ]}>
          <CText>{name}</CText>
          <Lock />
        </View>
      </View>
    );
  };
  return (
    <View style={[localStyles.container]}>
      <Spacer height={25} />

      {ListFrame({label: 'таны овог', name: 'Бат'})}
      <Spacer height={7} />
      {ListFrame({label: 'таны НЭР', name: 'Амгаланбаатар'})}
      <Spacer height={7} />
      {ListFrame({label: 'Регистрийн дугаар', name: 'A232'})}
      <Spacer height={7} />
      {ListFrame({label: 'Хүйс', name: 'Эр'})}
      <Spacer height={7} />
      <View>
        <CText
          style={localStyles.label}
          fontWeight={'600'}
          lineHeight={12}
          type={'s10'}>
          Утасны дугаар
        </CText>
        <CInput
          placeHolder={'Утасны дугаар'}
          // _value={value}
          // toGetTextFieldValue={onChange}
          // _errorText={errors?.email && true}
          autoCapitalize={'none'}
          inputContainerStyle={[
            localStyles.inputContainerStyle,
            {
              borderColor: colors.gray200,
            },
          ]}
        />
      </View>
      <Spacer height={7} />
      <View>
        <CText
          style={localStyles.label}
          fontWeight={'600'}
          lineHeight={12}
          type={'s10'}>
          Гэрийн хаяг
        </CText>
        <CInput
          placeHolder={'Архангай аймаг, Хэрлэн сум'}
          // _value={value}
          // toGetTextFieldValue={onChange}
          // _errorText={errors?.email && true}
          autoCapitalize={'none'}
          inputContainerStyle={[
            localStyles.inputContainerStyle,
            {
              borderColor: colors.gray200,
            },
          ]}
        />
      </View>
      <Spacer height={7} />
      {ListFrame({label: 'Хүйс', name: 'Эр'})}
      <Spacer height={25} />
    </View>
  );
};

export default ScrollInfo;

const localStyles = StyleSheet.create({
  container: {
    ...styles.ph16,
  },
  framestyle: {
    ...styles.rowSpaceBetween,
    ...styles.ph12,
    ...styles.pv16,
    borderRadius: moderateScale(12),
    borderWidth: moderateScale(1.28),
  },
  label: {
    textTransform: 'uppercase',
  },
  inputContainerStyle: {
    backgroundColor: 'white',
    borderRadius: moderateScale(12),
    height: moderateScale(51),
    ...styles.ph12,
  },
  inputBoxStyle: {
    // ...styles.ph15,
  },
});
