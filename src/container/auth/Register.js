// Library Imports

import {useSelector} from 'react-redux';
import {StackNav, TabNav} from '../../navigation/NavigationKeys';
import {KeyboardAvoidingView, TouchableOpacity, View} from 'react-native';
import CInput from '../../components/common/CInput';
import CText from '../../components/common/CText';
import {styles} from '../../themes';

import {Phone, VLogo, XClose} from '../../assets/svgs';
import {CHeader} from '../../components/common/CHeader';
import CSafeAreaView from '../../components/common/CSafeAreaView';
import Spacer from '../../common/spacer';
import CButton from '../../components/common/CButton';
import {Controller, useForm} from 'react-hook-form';
import {requiredMessage} from '../../common/formMessage';
import {yupResolver} from '@hookform/resolvers/yup';
import {axiosAuthGeneral, endpoints} from '../../utils/axios';
import {useState} from 'react';
import Spinner from 'react-native-loading-spinner-overlay';
import {sendEmailPin} from '../../common/formScheme';

const Register = ({navigation}) => {
  const colors = useSelector(state => state.theme.theme);
  const [loading, setloading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: {errors},
    setError,
  } = useForm({resolver: yupResolver(sendEmailPin)});
  const handlePressHomeTab = () => {
    navigation.navigate(TabNav.HomeTab);
  };
  const handlePressLogin = () => {
    navigation.navigate(StackNav.Login);
  };

  const onHandler = async value => {
    const URL = endpoints.password.send_email_pin;

    const body = {
      type: 'register',
      email: value?.email,
    };

    try {
      setloading(true);
      const response = await axiosAuthGeneral.post(URL, body);

      if (response?.data?.response_code == 200) {
        navigation.navigate(StackNav.ConfirmOtp, value);
      }

      setloading(false);
    } catch (error) {
      setError('email', {
        type: 'manual',
        message: error,
      });
      setloading(false);
      return error;
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'height' : 'height'}
      style={[styles.flex, {backgroundColor: colors.backgroundColor}]}>
      <CSafeAreaView>
        <Spinner visible={loading} />
        <CHeader
          total={'Бүртгүүлэх'}
          rightIcon={<XClose />}
          onPressRightIcon={handlePressHomeTab}
        />
        <>
          <View style={[styles.flexCenter]}>
            <VLogo />
            <View style={styles.ph40}>
              <CText
                align={'center'}
                style={styles.pt16}
                lineHeight={20}
                fontWeight={'400'}
                color={colors.gray600}
                type={'r14'}>
                Утасны дугаар эсвэл цахим шуудангаа оруулан баталгаажуулна уу
              </CText>
            </View>
          </View>
          <View style={[styles.p16, styles.justifyEnd]}>
            <Controller
              control={control}
              rules={{
                required: true,
              }}
              render={({field: {onChange, onBlur, value}}) => (
                <CInput
                  placeHolder={'Цахим шуудан'}
                  _value={value}
                  _errorText={errors?.email && true}
                  autoCapitalize={'none'}
                  insideLeftIcon={() => <Phone />}
                  toGetTextFieldValue={onChange}
                  label={'Утасны дугаар/Цахим шуудан'}
                  inputBoxStyle={[styles.ml5]}
                />
              )}
              name="email"
            />
            <Spacer height={6} />
            {errors?.email && requiredMessage(errors?.email?.message)}

            <Spacer height={12} />
            <CButton
              onPress={() => {
                loading ? null : handleSubmit(onHandler)();
              }}
              title={'Баталгаажуулах'}
              type={'S16'}
              containerStyle={[{height: 48}]}
            />
            <Spacer height={8} />

            <TouchableOpacity onPress={handlePressLogin} style={[styles.pv12]}>
              <CText
                align={'center'}
                lineHeight={24}
                color={colors.gray500}
                type={'m16'}>
                Бүртгэлтэй хэрэглэгч үү?{' '}
                <CText
                  align={'center'}
                  lineHeight={24}
                  fontWeight={'600'}
                  color={colors.primary700}
                  type={'m16'}>
                  Нэвтрэх
                </CText>
              </CText>
            </TouchableOpacity>
            <Spacer height={12} />
          </View>
        </>
      </CSafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default Register;
