// Library Imports

import {useSelector} from 'react-redux';
import {StackNav} from '../../navigation/NavigationKeys';
import {KeyboardAvoidingView, StyleSheet, View} from 'react-native';
import CText from '../../components/common/CText';
import {commonColor, styles} from '../../themes';

import {InfoCircleRed, VLogo} from '../../assets/svgs';
import {CHeader} from '../../components/common/CHeader';
import CSafeAreaView from '../../components/common/CSafeAreaView';
import Spacer from '../../common/spacer';
import CButton from '../../components/common/CButton';
import {Controller, useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {axiosAimag, axiosPass, endpoints} from '../../utils/axios';
import {useState} from 'react';
import Spinner from 'react-native-loading-spinner-overlay';
import {sendPin} from '../../common/formScheme';
import {MaskEmail} from '../../utils/formatTime';
import {OtpInput} from 'react-native-otp-entry';
import {deviceWidth, moderateScale} from '../../common/constants';
import ResendCodeTimer from '../../components/common/resend-code-timer';
const ConfirmOtp = ({navigation, route}) => {
  const {email} = route?.params;

  const colors = useSelector(state => state.theme.theme);
  const [loading, setloading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: {errors},
    setError,
  } = useForm({
    resolver: yupResolver(sendPin),
    defaultValues: {
      email: email,
    },
  });

  const onHandler = async value => {
    const URL = endpoints.password.check_email_pin;

    try {
      const body = {
        email: value?.email,
        pin: Number(value?.pin),
        type: 'register',
      };

      setloading(true);
      const response = await axiosPass.post(URL, body);
      if (response?.data?.response_code == 200) {
        navigation.navigate(StackNav.EnterInfo, email);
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

  const handleResend = async () => {
    const URL = endpoints.password.send_email_pin;
    const body = {
      email: email,
      type: 'register',
    };
    try {
      setloading(true);
      await axiosAimag.post(URL, body);
      setloading(false);
    } catch (error) {
      setError('email', {
        type: 'manual',
        message: error?.data?.response_msg,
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
          total={'Баталгаажуулалт'}
          //   onPressRightIcon={handlePressLogin}
        />

        <>
          <View style={[styles.selfCenter]}>
            <Spacer height={16} />
            <View style={[styles.center]}>
              <VLogo />
            </View>
            <Spacer height={16} />
            <View style={styles.ph40}>
              <CText
                align={'center'}
                lineHeight={20}
                fontWeight={'400'}
                color={colors.gray600}
                type={'r14'}>
                Таны{' '}
                <CText
                  align={'center'}
                  lineHeight={20}
                  fontWeight={'600'}
                  color={colors.primary700}
                  type={'r14'}>
                  {MaskEmail(email)}
                </CText>{' '}
                цахим шуудан руу баталгажуулалт хийх 4 оронтой кодыг илгээлээ
              </CText>
            </View>
          </View>
          <View style={[styles.p16]}>
            <View style={[styles.center]}>
              <CText
                align={'center'}
                lineHeight={20}
                fontWeight={'400'}
                color={colors.gray500}
                type={'r14'}>
                Баталгаажуулах код
              </CText>
              <Spacer height={6} />

              <Controller
                control={control}
                rules={{
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <OtpInput
                    numberOfDigits={4}
                    type={'numeric'}
                    autoFocus
                    onTextChange={onChange}
                    theme={{
                      inputsContainerStyle: localStyles.inputsContainer,
                      inputFieldStyle: localStyles.inputField,
                      focusedPinCodeContainerStyle: [
                        localStyles.focusedInputField,
                        {
                          borderColor: errors?.pin
                            ? colors.red500
                            : colors.gray200,
                        },
                      ],
                      containerStyle: localStyles.containerStyle,
                      focusStickStyle: localStyles.focusStickStyle,
                      pinCodeTextStyle: [
                        localStyles.textStyle,
                        {
                          color: errors?.pin ? colors.red500 : colors.gray900,
                        },
                      ],
                      pinCodeContainerStyle: [
                        localStyles.pinCodeContainerStyle,
                        {
                          borderColor: errors?.pin
                            ? colors.red500
                            : colors.gray200,
                        },
                      ],
                    }}
                  />
                )}
                name="pin"
              />

              {errors?.pin && (
                <>
                  <Spacer height={6} />
                  <View style={[styles.rowStart]}>
                    <InfoCircleRed />
                    <CText
                      style={styles.ml5}
                      align={'center'}
                      lineHeight={20}
                      fontWeight={'400'}
                      color={colors.red500}
                      type={'r12'}>
                      Баталгаажуулах код буруу байна
                    </CText>
                  </View>
                </>
              )}
              <ResendCodeTimer onResend={handleResend} />
            </View>

            <Spacer height={24} />

            <CButton
              onPress={() => {
                handleSubmit(onHandler)();
              }}
              title={'Баталгаажуулах'}
              type={'S16'}
              containerStyle={[{height: 48}]}
            />
            <Spacer height={12} />
          </View>
        </>
      </CSafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default ConfirmOtp;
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
