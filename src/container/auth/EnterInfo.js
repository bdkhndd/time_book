// Library Imports

import {useSelector} from 'react-redux';
import {useState} from 'react';
import {StackNav, TabNav} from '../../navigation/NavigationKeys';
import {
  FlatList,
  KeyboardAvoidingView,
  StyleSheet,
  View,
  TouchableOpacity,
} from 'react-native';
import CInput from '../../components/common/CInput';
import CText from '../../components/common/CText';
import {styles} from '../../themes';

import {
  CheckCircle,
  CheckCircleGreen,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Modal_fail,
  Modal_succes,
  XClose,
} from '../../assets/svgs';
import Spinner from 'react-native-loading-spinner-overlay';
import {CHeader} from '../../components/common/CHeader';
import CSafeAreaView from '../../components/common/CSafeAreaView';
import Spacer from '../../common/spacer';
import CButton from '../../components/common/CButton';
import {getHeight, moderateScale} from '../../common/constants';
import {useGetAddress, useGetGroupUser} from '../../api/address';
import Province from '../../components/card/province';
import {requiredMessage} from '../../common/formMessage';
import {Controller, useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {privacyInfo} from '../../common/formScheme';
import {emailRegexRegister, mongolianPhoneRegex} from '../../utils/validators';
import {axiosCRUD, endpoints} from '../../utils/axios';
import {useBoolean} from '../../hook/useBoolean';
import SuccessModal from '../../components/models/SuccessModal';
import FailedModal from '../../components/models/FailedModal';

const EnterInfo = ({navigation, route}) => {
  const colors = useSelector(state => state.theme.theme);
  const {params} = route;
  const detectInputType = value => {
    if (emailRegexRegister.test(value)) {
      return 'email';
    } else if (mongolianPhoneRegex.test(value)) {
      return 'phone';
    } else {
      return 'invalid';
    }
  };

  const type = detectInputType(params);

  const [isOpen, setOpen] = useState(false);
  const [loading, setloading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [selected_aimag, setSelectedAimag] = useState({});
  const [state, setState] = useState({
    passValue: '',
    repeatValue: '',
  });
  const hasUpperAndLower = /(?=.*[a-z])(?=.*[A-Z])/.test(state?.passValue);
  const hasNumberAndSymbol = /(?=.*\d)(?=.*[^A-Za-z0-9])/.test(
    state?.passValue,
  );
  const hasMinLength = state?.passValue.length >= 8;
  const passwordsMatch =
    state?.passValue === state?.repeatValue && state?.passValue !== '';
  const eyeBoolean = useBoolean();
  const eyeRePassBoolean = useBoolean();

  const {address, addressLoading, addressError} = useGetAddress();
  const {userGroup, userGroupLoading, userGroupError} = useGetGroupUser();
  const {
    control,
    handleSubmit,
    formState: {errors},
    setError,
    setValue,
  } = useForm({
    resolver: yupResolver(privacyInfo),
    defaultValues: {
      email: type === 'email' ? params : '',
      phone: type === 'phone' ? params : '',
      selectedValues: {
        aimag_id: null,
        sum_id: null,
        horoo_id: null,
      },
    },
  });

  const onHandler = async value => {
    const URL = endpoints.create_user.create_user;
    const filteredGroup = userGroup.filter(
      group => group?.user_group_type_id === 11,
    );

    try {
      const body = {
        user_group_id: filteredGroup[0].id,
        email: value?.email,
        phone: value?.phone,
        first_name: value?.first_name,
        last_name: value?.last_name,
        aimag_id: value?.selectedValues?.aimag_id,
        sum_id: value?.selectedValues?.sum_id,
        horoo_id: value?.selectedValues?.horoo_id,
        user_password: value?.repeatPassword,
      };
      setloading(true);
      const response = await axiosCRUD.post(URL, body);
      if (response?.data?.response_code == 200) {
        setModalVisible(true);
      }
      setloading(false);
    } catch (error) {
      setModalVisible1(true);
      setloading(false);
      return error;
    }
  };

  const toggleDropdown = () => {
    setOpen(!isOpen);
  };

  const handlePressLogin = () => {
    navigation.navigate(TabNav.HomeTab);
  };

  const onPressModalClose = () => {
    setModalVisible(false);
    navigation.navigate(StackNav.Login);
  };

  const onPressModalClose1 = () => {
    setModalVisible1(false);
    handleSubmit(onHandler)();
  };
  const onPressModalClose2 = () => {
    setModalVisible1(false);
  };

  const onSecure = () => {
    eyeBoolean.onToggle();
  };

  const onSecureRepass = () => {
    eyeRePassBoolean.onToggle();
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
  const renderScreen = (
    <>
      <FlatList
        style={styles.flex}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View style={styles.p16}>
              <>
                <>
                  <Controller
                    control={control}
                    rules={{
                      required: true,
                    }}
                    render={({field: {onChange, onBlur, value}}) => (
                      <CInput
                        placeHolder={'Утасны дугаараа оруулна уу'}
                        _value={value}
                        _errorText={errors?.phone && true}
                        autoCapitalize={'none'}
                        toGetTextFieldValue={onChange}
                        label={'Утасны дугаар'}
                        keyBoardType={'phone-pad'}
                        _editable={type === 'phone' ? false : true}
                      />
                    )}
                    name="phone"
                  />
                  {
                    <>
                      <Spacer height={5} />
                      {errors?.phone && requiredMessage(errors?.phone?.message)}
                      <Spacer height={8} />
                    </>
                  }
                </>

                <>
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
                        toGetTextFieldValue={onChange}
                        label={'Утасны дугаар/Цахим шуудан'}
                        _editable={type === 'email' ? false : true}
                      />
                    )}
                    name="email"
                  />
                  <>
                    <Spacer height={5} />
                    {errors?.email && requiredMessage(errors?.email?.message)}
                    <Spacer height={8} />
                  </>
                </>

                <>
                  <Controller
                    control={control}
                    rules={{
                      required: true,
                    }}
                    render={({field: {onChange, onBlur, value}}) => (
                      <CInput
                        placeHolder={'Эцэг/Эхийн нэрээ оруулна уу'}
                        _value={value}
                        _errorText={errors?.last_name && true}
                        autoCapitalize={'none'}
                        toGetTextFieldValue={onChange}
                        label={'Эцэг/Эхийн нэр'}
                      />
                    )}
                    name="last_name"
                  />

                  <>
                    <Spacer height={5} />
                    {errors?.last_name &&
                      requiredMessage(errors?.last_name?.message)}
                  </>
                </>
                <Spacer height={8} />
                <>
                  <Controller
                    control={control}
                    rules={{
                      required: true,
                    }}
                    render={({field: {onChange, onBlur, value}}) => (
                      <CInput
                        placeHolder={'Өөрийн нэрээ оруулна уу'}
                        _value={value}
                        _errorText={errors?.first_name && true}
                        autoCapitalize={'none'}
                        toGetTextFieldValue={onChange}
                        label={'Өөрийн нэр'}
                      />
                    )}
                    name="first_name"
                  />
                  <>
                    <Spacer height={5} />
                    {errors?.first_name &&
                      requiredMessage(errors?.first_name?.message)}
                  </>
                </>

                <Spacer height={20} />
                <>
                  <Controller
                    control={control}
                    rules={{
                      required: true,
                    }}
                    render={({field: {onChange, onBlur, value}}) => (
                      <CInput
                        placeHolder={'Нууц үгээ оруулна уу'}
                        _value={value}
                        _errorText={errors?.password && true}
                        autoCapitalize={'none'}
                        rightAccessory={rightAccessory}
                        _isSecure={!eyeBoolean.value}
                        toGetTextFieldValue={text => {
                          onChange(text);
                          setState(prevState => ({
                            ...prevState,
                            passValue: text,
                          }));
                        }}
                        label={'Нууц үг'}
                      />
                    )}
                    name="password"
                  />
                </>
                <Spacer height={8} />
                <>
                  <Controller
                    control={control}
                    rules={{
                      required: true,
                    }}
                    render={({field: {onChange, onBlur, value}}) => (
                      <CInput
                        placeHolder={'Нууц үгээ давтан оруулна уу'}
                        _value={value}
                        _errorText={errors?.repeatPassword && true}
                        autoCapitalize={'none'}
                        _isSecure={!eyeRePassBoolean.value}
                        rightAccessory={rightAccessoryRePass}
                        toGetTextFieldValue={text => {
                          onChange(text);
                          setState(prevState => ({
                            ...prevState,
                            repeatValue: text,
                          }));
                        }}
                        label={'Нууц үг давтах'}
                      />
                    )}
                    name="repeatPassword"
                  />
                </>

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
              </>
              <Spacer height={8} />
              <>
                <View>
                  <View style={[styles.rowSpaceBetween]}>
                    <CText
                      lineHeight={20}
                      fontWeight={'400'}
                      color={colors.gray500}
                      type={'r14'}>
                      Аймаг, нийслэл сонгох:
                    </CText>
                  </View>
                  <Spacer height={getHeight(5)} />
                </View>
                <TouchableOpacity
                  onPress={toggleDropdown}
                  style={[
                    localStyles.selectAimag,
                    {
                      borderColor: errors?.horoo_id
                        ? colors.alertColor
                        : isOpen
                        ? colors.primary500
                        : colors.gray200,
                    },
                  ]}>
                  <CText>
                    {selected_aimag &&
                    selected_aimag.aimag_name &&
                    selected_aimag.sum_name
                      ? `${selected_aimag?.aimag_name} / ${selected_aimag?.sum_name} `
                      : 'Сонгох'}
                  </CText>
                  {isOpen ? (
                    <ChevronDown width={moderateScale(12)} />
                  ) : (
                    <ChevronRight width={moderateScale(12)} />
                  )}
                </TouchableOpacity>
                <Spacer height={5} />
                {isOpen && (
                  <Province
                    address={address}
                    closeDropDown={value => setOpen(value)}
                    provinceInfo={item => {
                      setSelectedAimag(item);
                      setValue('selectedValues.aimag_id', item?.aimag_id);
                      setValue('selectedValues.sum_id', item?.sum_id);
                      setValue('selectedValues.horoo_id', item?.horoo_id);
                    }}
                  />
                )}
                {
                  <>
                    {errors?.selectedValues?.horoo_id &&
                      requiredMessage(errors?.selectedValues?.horoo_id.message)}
                  </>
                }
              </>

              <Spacer height={8} />
            </View>
          </>
        }
      />
      <View style={[styles.p16]}>
        <CButton
          title={'Бүртгэл үүсгэх'}
          onPress={() => {
            handleSubmit(onHandler)();
          }}
          type={'S16'}
          containerStyle={localStyles.button}
        />
      </View>
    </>
  );
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'height' : 'height'}
      style={[localStyles.root, {backgroundColor: colors.backgroundColor}]}>
      <Spinner visible={loading} />
      <CSafeAreaView>
        <CHeader
          total={'Хувийн мэдээлэл'}
          rightIcon={<XClose />}
          onPressRightIcon={handlePressLogin}
        />
        {!addressError && !userGroupError && renderScreen}
        <SuccessModal
          visible={modalVisible}
          onPressModalClose={onPressModalClose}
          headerTitle={'Бүртгэл амжилттай'}
          subTitle={
            'Таны бүртгэл амжилттай үүслээ. Хэрэглэгчийн эрхээрээ нэвтэрч орно уу.'
          }
          btnText2={'Нэвтрэх'}
          itemImage={<Modal_succes style={styles.selfCenter} />}
          onPressBtn2={onPressModalClose}
        />
        <FailedModal
          visible={modalVisible1}
          onPressModalClose={onPressModalClose2}
          headerTitle={'Бүртгэл амжилтгүй'}
          subTitle={
            'Таны бүртгэлийг системд үүсгэж чадсангүй. Түр хүлээгээд дахин оролдоно уу.'
          }
          btnText2={'Дахин оролдох'}
          itemImage={<Modal_fail style={styles.selfCenter} />}
          onPressBtn2={onPressModalClose1}
        />
      </CSafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default EnterInfo;

const localStyles = StyleSheet.create({
  root: {
    flex: 1,
  },
  button: {
    height: 48,
  },
  selectAimag: {
    borderWidth: moderateScale(1),
    borderRadius: moderateScale(8),
    ...styles.ph15,
    height: 48,
    ...styles.rowSpaceBetween,
  },
});
