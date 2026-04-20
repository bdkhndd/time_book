// Library Imports

import {useSelector} from 'react-redux';
import {StackNav, TabNav} from '../../navigation/NavigationKeys';
import {
  FlatList,
  KeyboardAvoidingView,
  StyleSheet,
  Switch,
  View,
  TouchableOpacity,
  Platform,
} from 'react-native';
import CInput from '../../components/common/CInput';
import CText from '../../components/common/CText';
import {styles} from '../../themes';
import {deviceHeight, moderateScale} from '../../common/constants';

import {Eye, EyeOff, Lock, Phone, VLogo, XClose} from '../../assets/svgs';
import Spinner from 'react-native-loading-spinner-overlay';
import {CHeader} from '../../components/common/CHeader';
import CSafeAreaView from '../../components/common/CSafeAreaView';
import Spacer from '../../common/spacer';
import CButton from '../../components/common/CButton';
import {Controller} from 'react-hook-form';
import useLogin from '../../hook/useLogin';
import {requiredMessage} from '../../common/formMessage';
import {useBoolean} from '../../hook/useBoolean';

const Login = ({navigation}) => {
  const colors = useSelector(state => state.theme.theme);
  const isHide = useBoolean(false);
  const isEnable = useBoolean(false);

  const {onHandler, loading, control, handleSubmit, errors, errorBack} =
    useLogin();

  const handlePressLogin = () => {
    navigation.navigate(TabNav.HomeTab);
  };

  const handlePressRegister = () => {
    navigation.navigate(StackNav.Register);
  };

  const handlePressResetPassword = () => {
    navigation.navigate(StackNav.ResetPassword);
  };

  const onPressConfirmPasswordEyeIcon = () => {
    isHide.onToggle();
  };

  const RightPasswordEyeIcon = () => (
    <TouchableOpacity onPress={onPressConfirmPasswordEyeIcon}>
      {!isHide.value ? <Eye /> : <EyeOff />}
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
      style={[localStyles.root, {backgroundColor: colors.backgroundColor}]}>
      <Spinner visible={loading} />
      <CSafeAreaView style={{flex: 1}}>
        <CHeader
          total={'Бүртгүүлэх'}
          rightIcon={<XClose />}
          onPressRightIcon={handlePressLogin}
        />
        <FlatList
          style={styles.flex}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{flexGrow: 1}}
          ListHeaderComponent={
            <>
              <View
                style={[
                  styles.flexCenter,
                  {height: deviceHeight / 2 - moderateScale(100)},
                ]}>
                <VLogo />
                <View style={styles.ph40}>
                  <CText
                    align={'center'}
                    style={styles.pt16}
                    lineHeight={20}
                    fontWeight={'400'}
                    color={colors.gray600}
                    type={'r14'}>
                    Утасны дугаар/Цахим шуудан болон нууц үгээ ашиглан системд
                    нэвтэрнэ үү
                  </CText>
                </View>
              </View>
              <View style={styles.p16}>
                <Controller
                  control={control}
                  rules={{
                    required: true,
                  }}
                  render={({field: {onChange, onBlur, value}}) => (
                    <CInput
                      placeHolder={'Утасны дугаар/цахим шуудан'}
                      _value={value}
                      _errorText={errors?.email && true}
                      autoCapitalize={'none'}
                      insideLeftIcon={() => <Phone />}
                      toGetTextFieldValue={onChange}
                      label={'Утасны дугаар/цахим шуудан'}
                      labelStyle={localStyles.labelStyle}
                      inputBoxStyle={[localStyles.inputBoxStyle]}
                    />
                  )}
                  name="email"
                />
                <Spacer height={6} />
                {errors?.email &&
                  requiredMessage('Цахим шуудан талбарыг бөглөнө үү.')}
                <Controller
                  control={control}
                  rules={{
                    required: true,
                  }}
                  render={({field: {onChange, onBlur, value}}) => (
                    <CInput
                      placeHolder={'Нууц үгээ оруулна уу'}
                      _value={value}
                      _isSecure={!isHide.value}
                      _errorText={errors?.password && true}
                      autoCapitalize={'none'}
                      insideLeftIcon={() => <Lock />}
                      toGetTextFieldValue={onChange}
                      label={'Нууц үг'}
                      inputBoxStyle={[localStyles.inputBoxStyle]}
                      rightAccessory={() => <RightPasswordEyeIcon />}
                    />
                  )}
                  name="password"
                />
                <Spacer height={6} />
                {(errorBack && requiredMessage(errorBack)) ||
                  (errors?.password &&
                    requiredMessage('Та нууц үг талбарыг бөглөнө үү.')) ||
                  (errors?.email &&
                    requiredMessage('Цахим шуудан талбарыг бөглөнө үү.'))}
                <Spacer height={18} />
                <View style={[localStyles.actionStyle]}>
                  <View style={styles.rowStart}>
                    <Switch
                      style={styles.mr8}
                      trackColor={{
                        false: colors.gray200,
                        true: colors.primary700,
                      }}
                      thumbColor={true ? colors.white : colors.gray200}
                      ios_backgroundColor={colors.gray200}
                      onValueChange={isEnable.toggle}
                      value={isEnable.value}
                    />
                    <CText lineHeight={20} color={colors.gray500} type={'m14'}>
                      Face ID ашиглах
                    </CText>
                  </View>
                  <CText
                    onPress={handlePressResetPassword}
                    lineHeight={20}
                    color={colors.primary700}
                    type={'m14'}>
                    Нууц үгээ мартсан уу?
                  </CText>
                </View>
                <Spacer height={12} />
                <CButton
                  onPress={() => {
                    loading ? null : handleSubmit(onHandler)();
                  }}
                  title={'Нэвтрэх'}
                  type={'S16'}
                  containerStyle={localStyles.button}
                />
                <Spacer height={12} />
                <TouchableOpacity
                  onPress={handlePressRegister}
                  style={styles.rowCenter}>
                  <CText color={colors.gray500} lineHeight={24} type={'m16'}>
                    Шинэ хэрэглэгч үү?{' '}
                    <CText
                      lineHeight={24}
                      type={'m16'}
                      color={colors.primary700}>
                      Бүртгүүлэх
                    </CText>
                  </CText>
                </TouchableOpacity>
              </View>
            </>
          }
        />
      </CSafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default Login;

const localStyles = StyleSheet.create({
  root: {
    flex: 1,
  },

  inputBoxStyle: {
    ...styles.ml5,
  },

  actionStyle: {
    ...styles.rowSpaceBetween,
    ...styles.pv8,
  },
  button: {
    height: 48,
  },
});
