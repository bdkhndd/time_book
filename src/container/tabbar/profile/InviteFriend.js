// Library Imports
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';

// General usage imports

// style and reduxs
import {useSelector} from 'react-redux';
import CHeader from '../../../components/common/CHeader';
import {getHeight, moderateScale} from '../../../common/constants';
import {commonColor, styles} from '../../../themes';
import CInput from '../../../components/common/CInput';
import {validateEmail, validatePassword} from '../../../utils/validators';
import CText from '../../../components/common/CText';
import CButton from '../../../components/common/CButton';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {Add_email} from '../../../assets/svgs';

// custom imports

// rendering main return ----------------------------------------------------------------------------
export default function InviteFriend({navigation}) {
  const colors = useSelector(state => state.theme.theme);
  const [add, setAdd] = useState([1]);
  console.log(add);
  const [inputs, setInputs] = useState({
    userPassword: {
      password: '',
      error: '',
    },
    newPassword: {
      password: '',
      error: '',
    },
  });
  const onPressNewLine = () => {
    const newElement = Math.random();
    setAdd([...add, newElement]);
  };
  const onChangedPassword = val => {
    const {msg} = validateEmail(val.trim());
    setInputs({
      ...inputs,
      userPassword: {
        ...inputs.userPassword,
        password: val.trim(),
        error: msg,
      },
    });
  };

  // password visible toggle
  const renderInputs = ({item}) => {
    return (
      <View>
        <CText color={commonColor.grayScale9} type={'r14'}>
          Урих и-мэйл хаяг
        </CText>
        <CInput
          placeHolder={'И-мэйл хаягаа оруулна уу'}
          keyBoardType={'default'}
          _value={inputs?.userPassword?.password}
          _errorText={inputs?.userPassword?.error}
          autoCapitalize={'none'}
          toGetTextFieldValue={onChangedPassword}
          inputContainerStyle={[
            {backgroundColor: colors.inputBg},
            localStyles.inputContainerStyle,
          ]}
        />
      </View>
    );
  };
  // rendering main
  return (
    <CSafeAreaView style={[{backgroundColor: commonColor.white}]}>
      <CHeader total={'Найзаа урих'} />
      <View style={localStyles.root}>
        <FlatList
          data={add}
          renderItem={renderInputs}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          style={styles.p16}
          ListFooterComponent={
            <TouchableOpacity
              onPress={onPressNewLine}
              style={[localStyles.addButton]}>
              <Add_email />
              <CText color={commonColor.grayScale9} type={'s14'}>
                Шинэ хаяг нэмэх
              </CText>
            </TouchableOpacity>
          }
        />
      </View>
      <View style={styles.ph16}>
        <CButton
          active={true}
          containerStyle={localStyles.button}
          type={'s14'}
          title={'Найзаа урих'}
        />
      </View>
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
  inputContainerStyle: {
    height: getHeight(48),
    borderRadius: moderateScale(8),
    borderWidth: moderateScale(1),
    borderColor: commonColor.grayScale300,
    ...styles.ph16,
    backgroundColor: commonColor.white,
    ...styles.rowSpaceBetween,
  },
  button: {
    borderRadius: moderateScale(8),
  },
  addButton: {
    ...styles.rowCenter,
    ...styles.pv12,
    backgroundColor: commonColor.grayScale1,
    borderRadius: moderateScale(8),
  },
});
