// Library Imports

import {useSelector} from 'react-redux';
import {StackNav} from '../../navigation/NavigationKeys';
import {
  FlatList,
  KeyboardAvoidingView,
  StyleSheet,
  View,
  TouchableOpacity,
} from 'react-native';
import CText from '../../components/common/CText';
import {commonColor, styles} from '../../themes';

import {
  CheckCircle,
  CheckCircleGreen,
  CheckIcon,
  Eye,
  EyeOff,
  Modal_succes,
} from '../../assets/svgs';
import {CHeader} from '../../components/common/CHeader';
import CSafeAreaView from '../../components/common/CSafeAreaView';
import Spacer from '../../common/spacer';
import CButton from '../../components/common/CButton';
import {Controller, useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {axiosPassword, endpoints} from '../../utils/axios';
import {useState} from 'react';
import Spinner from 'react-native-loading-spinner-overlay';
import {repeatPassSchema} from '../../common/formScheme';
import {deviceWidth, moderateScale} from '../../common/constants';
import CInput from '../../components/common/CInput';
import {requiredMessage} from '../../common/formMessage';
import {useBoolean} from '../../hook/useBoolean';
import SuccessModal from '../../components/models/SuccessModal';
const RepeatPassword = ({navigation, route}) => {
  const email = route?.params;

  const colors = useSelector(state => state.theme.theme);
  const [loading, setloading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: {errors},
    setError,
  } = useForm({resolver: yupResolver(repeatPassSchema)});
  const [passValue, setPassValue] = useState('');
  const [repeatValue, setRepeatValue] = useState('');
  const hasUpperAndLower = /(?=.*[a-z])(?=.*[A-Z])/.test(passValue);
  const hasNumberAndSymbol = /(?=.*\d)(?=.*[^A-Za-z0-9])/.test(passValue);
  const hasMinLength = passValue.length >= 8;
  const passwordsMatch = passValue === repeatValue && passValue !== '';
  const eyeBoolean = useBoolean();
  const eyeRePassBoolean = useBoolean();
  const [modalVisible, setModalVisible] = useState(false);

  const onSecure = () => {
    eyeBoolean.onToggle();
  };
  const onSecureRepass = () => {
    eyeRePassBoolean.onToggle();
  };
  const onHandler = async value => {
    const URL = endpoints.password.reset_password;

    try {
      const body = {
        email: email,
        password: value?.password,
        confirm_password: value?.repeatPassword,
      };

      setloading(true);
      const response = await axiosPassword.post(URL, body);

      if (response?.data?.response_code == 200) {
        setModalVisible(true);
      }
      setloading(false);
    } catch (error) {
      setError('pin', {
        type: 'manual',
        message: error?.data?.response_msg,
      });
      setloading(false);
      return error;
    }
  };
  const onPressModalClose = () => {
    setModalVisible(false);
    navigation.navigate(StackNav.Login);
  };

  const rightAccessory = () => {
    return (
      <TouchableOpacity onPress={onSecure}>
        {!eyeBoolean.value ? (
          <Eye width={24} height={24} />
        ) : (
          <EyeOff width={24} height={24} />
        )}
      </TouchableOpacity>
    );
  };

  const rightAccessoryRePass = () => {
    return (
      <TouchableOpacity onPress={onSecureRepass}>
        {!eyeRePassBoolean.value ? (
          <Eye width={24} height={24} />
        ) : (
          <EyeOff width={24} height={24} />
        )}
      </TouchableOpacity>
    );
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'height' : 'height'}
      style={[styles.flex, {backgroundColor: colors.backgroundColor}]}>
      <CSafeAreaView>
        <Spinner visible={loading} />
        <CHeader total={'Нууц үг сэргээх'} />

        <FlatList
          style={styles.flex}
          ListHeaderComponent={
            <>
              <View style={[styles.selfCenter]}>
                <Spacer height={17.5} />
                <View style={[styles.center]}>
                  <CheckIcon />
                </View>
                <Spacer height={16} />
                <View style={styles.ph40}>
                  <CText
                    align={'center'}
                    lineHeight={20}
                    fontWeight={'400'}
                    color={colors.gray600}
                    type={'r14'}>
                    Та өмнөх нууц үгээсээ өөр нууц үг үүсгэн ашиглана уу
                  </CText>
                </View>
              </View>
              <View style={[styles.p16]}>
                <Controller
                  control={control}
                  rules={{
                    required: true,
                  }}
                  render={({field: {onChange, onBlur, value}}) => (
                    <CInput
                      placeHolder={'Нууц үг'}
                      _value={value}
                      _errorText={errors?.password && true}
                      autoCapitalize={'none'}
                      toGetTextFieldValue={text => {
                        onChange(text);
                        setPassValue(text);
                      }}
                      label={'Нууц үг'}
                      inputBoxStyle={[styles.ml5]}
                      _isSecure={!eyeBoolean.value}
                      rightAccessory={rightAccessory}
                    />
                  )}
                  name="password"
                />
                <Spacer height={6} />

                <Controller
                  control={control}
                  rules={{
                    required: true,
                  }}
                  render={({field: {onChange, onBlur, value}}) => (
                    <CInput
                      placeHolder={'Нууц үг давтах'}
                      _value={value}
                      _errorText={errors?.repeatPassword && true}
                      autoCapitalize={'none'}
                      toGetTextFieldValue={text => {
                        onChange(text);
                        setRepeatValue(text);
                      }}
                      label={'Нууц үг давтах'}
                      _isSecure={!eyeRePassBoolean.value}
                      inputBoxStyle={[styles.ml5]}
                      rightAccessory={rightAccessoryRePass}
                    />
                  )}
                  name="repeatPassword"
                />
                <Spacer height={6} />
                {errors?.repeatPassword &&
                  requiredMessage(
                    'Таны оруулсан шинэ нууц үг таарахгүй байна.',
                  )}

                <Spacer height={12} />

                <View style={[styles.rowStart]}>
                  {hasUpperAndLower ? <CheckCircleGreen /> : <CheckCircle />}
                  <CText
                    style={styles.ml8}
                    fontWeight={'400'}
                    type={'r12'}
                    color={colors.gray500}>
                    Том ба жижиг үсэг оруулах
                  </CText>
                </View>

                <Spacer height={8} />
                <View style={[styles.rowStart]}>
                  {hasNumberAndSymbol ? <CheckCircleGreen /> : <CheckCircle />}
                  <CText
                    style={styles.ml8}
                    fontWeight={'400'}
                    type={'r12'}
                    color={colors.gray500}>
                    Тоон болон тэмдэгт оруулах
                  </CText>
                </View>
                <Spacer height={8} />

                <View style={[styles.rowStart]}>
                  {hasMinLength ? <CheckCircleGreen /> : <CheckCircle />}
                  <CText
                    style={styles.ml8}
                    fontWeight={'400'}
                    type={'r12'}
                    color={colors.gray500}>
                    Хамгийн багадаа 8 тэмдэгт оруулах
                  </CText>
                </View>
                <Spacer height={8} />

                <View style={[styles.rowStart]}>
                  {passwordsMatch ? <CheckCircleGreen /> : <CheckCircle />}
                  <CText
                    style={styles.ml8}
                    fontWeight={'400'}
                    type={'r12'}
                    color={colors.gray500}>
                    Хоёр нууц үг адил байх
                  </CText>
                </View>
              </View>
            </>
          }
        />
        <View style={[styles.mh16]}>
          <CButton
            onPress={() => {
              handleSubmit(onHandler)();
            }}
            title={'Нууц үг сэргээх'}
            type={'S16'}
            containerStyle={[{height: 48}]}
          />
          <Spacer height={12} />
        </View>
      </CSafeAreaView>
      <SuccessModal
        visible={modalVisible}
        onPressModalClose={onPressModalClose}
        headerTitle={'Нууц үг сэргээх амжилттай'}
        subTitle={
          'Таны нууц үг амжилттай сэргээгдлээ. Сэргээсэн нууц үгээ ашиглан нэвтрэнэ үү'
        }
        btnText2={'Нэвтрэх'}
        itemImage={<Modal_succes style={styles.selfCenter} />}
        onPressBtn2={onPressModalClose}
      />
    </KeyboardAvoidingView>
  );
};

export default RepeatPassword;
const localStyles = StyleSheet.create({
  containerStyle: {},
  inputsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: deviceWidth / 2 + 30,
  },
  inputField: {
    width: 20,
    height: 120,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: 'red',
    textAlign: 'center',
    fontSize: 24,
    color: '#333',
    backgroundColor: 'red',
  },
  focusedInputField: {},
  focusStickStyle: {
    height: 15,
    width: 3,
    backgroundColor: commonColor.gray200,
  },
  pinCodeContainerStyle: {
    width: moderateScale(48),
    height: moderateScale(52),
    borderRadius: 8,
    borderWidth: 1.28,
  },
  textStyle: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 28,
    alignSelf: 'center',
  },
});
