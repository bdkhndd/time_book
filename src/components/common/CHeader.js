import React, {useState} from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {colors, commonColor, styles} from '../../themes';
import {useNavigation} from '@react-navigation/native';
import CText from './CText';
import {deviceWidth, moderateScale} from '../../common/constants';
import {
  ArrowLeft,
  Bell,
  Chevron_Left,
  Dots,
  Dropdown,
  Edit,
  Filter_lines,
  FolderCheck05,
  MainLogo,
  Map_pin,
  Notification,
  PlusCircle,
  PlusCircleBlue,
  SearchLg,
  Shopping,
  XClose,
} from '../../assets/svgs';
import {useSelector} from 'react-redux';
import {UserHeaderAppBar} from '../profile/user-header-app-bar';
import {Modal} from 'react-native';
import {useBoolean} from '../../hook/useBoolean';
import CreatePostModal from '../models/create-post-modal';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {StackNav} from '../../navigation/NavigationKeys';
import CInput from './CInput';
import {
  addToSearchHistory,
  clearSearchHistory,
  getSearchHistory,
} from '../../utils/asyncstorage';
import {fLogoMain, GetGreeting} from '../../utils/formatTime';

export function CHeader({
  total,
  onPressBack,
  rightIcon,
  isHideBack,
  isLeftIcon,
  onPressRightIcon,
  border_width = 0.5,
}) {
  const navigation = useNavigation();

  const goBack = () => navigation.goBack();
  return (
    <View
      style={[
        localStyles.containerCHeader,

        {
          backgroundColor: commonColor.white,
          borderBottomWidth: moderateScale(border_width),
        },
      ]}>
      <TouchableOpacity style={[styles.p10]} onPress={onPressBack || goBack}>
        {!isHideBack && <ArrowLeft />}
      </TouchableOpacity>
      {!!isLeftIcon && isLeftIcon}
      <View style={[styles.flexCenter, styles.mh16]}>
        {!!total && (
          <CText
            lineHeight={28}
            numberOfLines={1}
            color={commonColor.grayScale9}
            fontWeight={'600'}
            type={'S17'}>
            {total}
          </CText>
        )}
      </View>
      {rightIcon ? (
        <TouchableOpacity
          style={[styles.p8, {flexDirection: 'row', alignItems: 'center'}]}
          onPress={onPressRightIcon}>
          {!!rightIcon && (
            <View style={{alignItems: 'center'}}>{rightIcon}</View>
          )}
        </TouchableOpacity>
      ) : (
        <View style={[styles.p20]} />
      )}
    </View>
  );
}

export function MainAppbar({
  style,
  onPress,
  //action buttons
  user_data,
  search_icon = true,
  plus_icon = true,
}) {
  const colors = useSelector(state => state.theme.theme);
  const toggleModal = useBoolean();
  const optionsToggle = useBoolean();
  const navigation = useNavigation();
  const handlePressPlus = () => {
    toggleModal.onToggle();
  };
  const handlePressNotification = () => {
    navigation.navigate(StackNav.Notification);
  };
  const handlePressSearch = () => {
    navigation.navigate(StackNav.SearchScreen);
  };
  const onHandleCreatePost = () => {
    optionsToggle.onToggle();
    toggleModal.onFalse();
  };

  return (
    <GestureHandlerRootView
      style={[localStyles.loggedInContainer, style && style]}>
      <View style={[styles.rowSpaceBetween, styles.flex]}>
        <TouchableOpacity
          onPress={onPress}
          style={[styles.flex, styles.mr24, styles.rowStart]}>
          <Image
            style={localStyles.avatar}
            source={
              user_data?.profile_photo
                ? {uri: user_data?.profile_photo}
                : fLogoMain()
            }
          />
          <View style={styles.pl12}>
            <CText
              type={'r12'}
              fontWeight={'400'}
              color={colors.dark ? colors.gray500 : colors.gray500}>
              {GetGreeting()}
            </CText>
            <TouchableOpacity style={styles.rowStart}>
              <CText
                fontWeight={'600'}
                lineHeight={20}
                type={'M14'}
                color={colors.dark ? colors.gray100 : colors.gray950}>
                {user_data?.short_name}
              </CText>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
        {search_icon == true && (
          <TouchableOpacity onPress={handlePressSearch} style={[styles.p8]}>
            <SearchLg />
          </TouchableOpacity>
        )}
        {plus_icon == true && (
          <TouchableOpacity onPress={handlePressPlus} style={styles.p8}>
            {!toggleModal.value ? <PlusCircle /> : <PlusCircleBlue />}
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={handlePressNotification} style={styles.p8}>
          <Bell />
        </TouchableOpacity>
      </View>
      {/* //modal section */}
      <Modal
        transparent={true}
        visible={toggleModal.value}
        animationType="fade"
        onRequestClose={handlePressPlus}>
        <TouchableOpacity
          style={localStyles.overlay}
          onPressIn={handlePressPlus} // Dismiss when pressing outside
        >
          <View
            style={[
              localStyles.dropdown,
              {
                width: deviceWidth * 0.48,
                backgroundColor: 'rgba(255, 255, 255, 1)',
              },
            ]}>
            <TouchableOpacity
              onPress={onHandleCreatePost}
              style={localStyles.dropdownItem}>
              <Edit />
              <CText
                style={styles.ml8}
                color={colors.gray700}
                lineHeight={20}
                fontWeight={'600'}
                type={'s14'}>
                Пост бичих
              </CText>
            </TouchableOpacity>
            <TouchableOpacity style={localStyles.dropdownItem}>
              <FolderCheck05 />
              <CText
                style={styles.ml8}
                color={colors.gray700}
                lineHeight={20}
                fontWeight={'600'}
                type={'s14'}>
                Зар оруулах
              </CText>
            </TouchableOpacity>
            <TouchableOpacity style={localStyles.dropdownItemLast}>
              <Shopping />
              <CText
                style={styles.ml8}
                color={colors.gray700}
                lineHeight={20}
                fontWeight={'600'}
                type={'s14'}>
                Бүтээгдэхүүн нэмэх
              </CText>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <CreatePostModal
        onPressCloseCreateModal={optionsToggle.onFalse}
        visible={optionsToggle.value}
      />
    </GestureHandlerRootView>
  );
}
export function MenuAppbar({
  style,
  onPress,
  //action buttons
}) {
  const colors = useSelector(state => state.theme.theme);
  const toggleModal = useBoolean();
  const optionsToggle = useBoolean();
  const navigation = useNavigation();

  const handlePressPlus = () => {
    toggleModal.onToggle();
  };
  const handlePressNotification = () => {
    navigation.navigate(StackNav.Notification);
  };
  const handlePressSearch = () => {
    navigation.navigate(StackNav.SearchScreen);
  };
  const onHandleCreatePost = () => {
    optionsToggle.onToggle();
    toggleModal.onFalse();
  };

  return (
    <GestureHandlerRootView
      style={[localStyles.loggedInContainer, style && style]}>
      <View style={[styles.rowSpaceBetween, styles.flex]}>
        <TouchableOpacity
          onPress={onPress}
          style={[styles.flex, styles.mr24, styles.rowStart]}>
          <View
            style={[
              {height: moderateScale(48), width: moderateScale(48)},
              styles.center,
            ]}>
            <MainLogo height={moderateScale(40)} width={moderateScale(40)} />
          </View>
          <View style={styles.pl8}>
            <CText
              type={'s18'}
              lineHeight={28}
              fontWeight={'600'}
              color={colors.dark ? colors.gray950 : colors.gray950}>
              Үндсэн цэс
            </CText>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePressSearch} style={[styles.p8]}>
          <SearchLg />
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePressPlus} style={styles.p8}>
          {!toggleModal.value ? <PlusCircle /> : <PlusCircleBlue />}
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePressNotification} style={styles.p8}>
          <Bell />
        </TouchableOpacity>
      </View>
      {/* //modal section */}
      <Modal
        transparent={true}
        visible={toggleModal.value}
        animationType="fade"
        onRequestClose={handlePressPlus}>
        <TouchableOpacity
          style={localStyles.overlay}
          onPressIn={handlePressPlus} // Dismiss when pressing outside
        >
          <View
            style={[
              localStyles.dropdown,
              {
                width: deviceWidth * 0.48,
                backgroundColor: 'rgba(255, 255, 255, 1)',
              },
            ]}>
            <TouchableOpacity
              onPress={onHandleCreatePost}
              style={localStyles.dropdownItem}>
              <Edit />
              <CText
                style={styles.ml8}
                color={colors.gray700}
                lineHeight={20}
                fontWeight={'600'}
                type={'s14'}>
                Пост бичих
              </CText>
            </TouchableOpacity>
            <TouchableOpacity style={localStyles.dropdownItem}>
              <FolderCheck05 />
              <CText
                style={styles.ml8}
                color={colors.gray700}
                lineHeight={20}
                fontWeight={'600'}
                type={'s14'}>
                Зар оруулах
              </CText>
            </TouchableOpacity>
            <TouchableOpacity style={localStyles.dropdownItemLast}>
              <Shopping />
              <CText
                style={styles.ml8}
                color={colors.gray700}
                lineHeight={20}
                fontWeight={'600'}
                type={'s14'}>
                Бүтээгдэхүүн нэмэх
              </CText>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <CreatePostModal
        onPressCloseCreateModal={optionsToggle.onFalse}
        onPressSuccess={optionsToggle.onFalse}
        visible={optionsToggle.value}
      />
    </GestureHandlerRootView>
  );
}

export function MainAppbarNotLogged({onPressSearch, style}) {
  const colors = useSelector(state => state.theme.theme);
  const navigation = useNavigation();

  const onPress = () => {
    // navigation.navigate(StackNav.Auth);
  };
  return (
    <View
      style={[
        localStyles.notLoggedContainerStyle,
        {
          backgroundColor: colors.white,
        },
        style && style,
      ]}>
      <View style={[styles.rowSpaceBetween, styles.flex]}>
        <TouchableOpacity
          onPress={onPress}
          style={[styles.flex, styles.mr24, styles.rowStart]}>
          <Map_pin />
          <View style={styles.pl8}>
            <CText
              type={'m14'}
              color={colors.dark ? colors.gray400 : colors.gray400}>
              Байршил
            </CText>
            <TouchableOpacity onPress={onPress} style={styles.rowStart}>
              <CText
                lineHeight={20}
                type={'M16'}
                color={colors.dark ? colors.gray950 : colors.gray950}>
                Сүхбаатар, Улаанбаатар
              </CText>
              <Dropdown />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          // onPress={onPressSearch}
          style={[
            localStyles.iconContainer,
            styles.mr8,
            {borderColor: colors.gray100},
          ]}>
          <CText
            lineHeight={20}
            type={'M16'}
            align={'center'}
            color={colors.dark ? colors.black : colors.black}>
            MN
          </CText>
        </TouchableOpacity>
        <TouchableOpacity
          // onPress={onPressSearch}
          style={[localStyles.iconContainer, {borderColor: colors.gray100}]}>
          <View
            style={[
              styles.center,
              {
                width: moderateScale(24),
                height: moderateScale(24),
              },
            ]}>
            <Notification />
            <View
              style={[
                localStyles.notificationDotStyle,
                {
                  backgroundColor: colors.primary500,
                },
              ]}
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export function AppBarWithUser({isLeftIcon, user_data, post_data}) {
  const navigation = useNavigation();

  const goBack = () => navigation.goBack();
  return (
    <View
      style={[
        localStyles.containerWithUser,
        {backgroundColor: commonColor.white},
      ]}>
      {!!isLeftIcon && isLeftIcon}
      <UserHeaderAppBar user_data={user_data} post_data={post_data} />
      <TouchableOpacity style={[styles.p8]}>
        <Dots width={24} height={24} />
      </TouchableOpacity>
    </View>
  );
}
export function AppBarWithSearch({onPressBack, setIsFocused, inPutRef}) {
  const navigation = useNavigation();
  const goBack = () => navigation.goBack();

  const [searchTerm, setSearchTerm] = useState('');
  const [history, setHistory] = useState([]);

  const handleTextSubmit = async () => {
    if (searchTerm.trim()) {
      await addToSearchHistory(searchTerm);
      setHistory(await getSearchHistory());
      setSearchTerm('');
    }
  };

  const handleClearHistory = async () => {
    await clearSearchHistory();
    setHistory([]);
  };

  const rightAccessory = () => {
    return (
      <TouchableOpacity
        onPress={() => {
          setSearchTerm('');
        }}
        style={[{padding: 2}]}>
        <XClose width={20} height={20} />
      </TouchableOpacity>
    );
  };
  return (
    <View
      style={[
        localStyles.containerWithUser,
        {backgroundColor: commonColor.white},
      ]}>
      <TouchableOpacity style={[styles.p8]} onPress={onPressBack || goBack}>
        {<ArrowLeft />}
      </TouchableOpacity>
      <View style={{flex: 1}}>
        <CInput
          _onFocus={() => setIsFocused(true)}
          handleTextSubmit={handleTextSubmit}
          fieldRef={inPutRef}
          placeHolder={'Хайлт хийх'}
          _value={searchTerm}
          autoCapitalize={'none'}
          toGetTextFieldValue={setSearchTerm}
          inputBoxStyle={[localStyles.inputBoxStyle]}
          inputContainerStyle={[localStyles.inputContainerStyle]}
          rightAccessory={searchTerm && rightAccessory}
        />
      </View>
    </View>
  );
}
export function AppBarWithSearchAdvertise({
  onPressBack,
  setIsFocused,
  inPutRef,
  onPressFilter,
  length,
}) {
  const navigation = useNavigation();
  const goBack = () => navigation.goBack();

  const [searchTerm, setSearchTerm] = useState('');
  const [history, setHistory] = useState([]);

  const handleTextSubmit = async () => {
    if (searchTerm.trim()) {
      await addToSearchHistory(searchTerm);
      setHistory(await getSearchHistory());
      setSearchTerm('');
    }
  };

  const handleClearHistory = async () => {
    await clearSearchHistory();
    setHistory([]);
  };

  const rightAccessory = () => {
    return (
      <TouchableOpacity
        onPress={() => {
          setSearchTerm('');
        }}
        style={[{padding: 2}]}>
        <XClose width={20} height={20} />
      </TouchableOpacity>
    );
  };
  return (
    <View
      style={[
        localStyles.containerWithUserAdver,
        {backgroundColor: commonColor.white},
      ]}>
      <TouchableOpacity style={[styles.p8]} onPress={onPressBack || goBack}>
        {<ArrowLeft />}
      </TouchableOpacity>
      <View style={{flex: 1}}>
        <CInput
          _onFocus={() => setIsFocused(true)}
          handleTextSubmit={handleTextSubmit}
          fieldRef={inPutRef}
          placeHolder={length ? `${length} зарууд` : 'Хайлт хийх'}
          _value={searchTerm}
          autoCapitalize={'none'}
          toGetTextFieldValue={setSearchTerm}
          inputBoxStyle={[localStyles.inputBoxStyle]}
          inputContainerStyle={[localStyles.inputContainerStyle]}
          rightAccessory={searchTerm && rightAccessory}
        />
      </View>
      <TouchableOpacity
        style={[{width: 44, height: 44}, styles.center, styles.ml5]}
        onPress={onPressFilter}>
        {<Filter_lines width={20} height={20} />}
        <View style={[localStyles.redDot]} />
      </TouchableOpacity>
    </View>
  );
}
export function AppBarWithSearchService({onPressBack, setIsFocused, inPutRef}) {
  const navigation = useNavigation();
  const goBack = () => navigation.goBack();

  const [searchTerm, setSearchTerm] = useState('');

  const rightAccessory = () => {
    return (
      <TouchableOpacity
        onPress={() => {
          setSearchTerm('');
        }}
        style={[{padding: 2}]}>
        <XClose width={20} height={20} />
      </TouchableOpacity>
    );
  };
  return (
    <View
      style={[
        localStyles.containerWithUser,
        {backgroundColor: commonColor.white},
      ]}>
      <TouchableOpacity style={[styles.p8]} onPress={onPressBack || goBack}>
        {<ArrowLeft />}
      </TouchableOpacity>
      <View style={{flex: 1}}>
        <CInput
          _onFocus={() => setIsFocused(true)}
          fieldRef={inPutRef}
          placeHolder={'Хайлт хийх'}
          _value={searchTerm}
          autoCapitalize={'none'}
          toGetTextFieldValue={setSearchTerm}
          inputBoxStyle={[localStyles.inputBoxStyle]}
          inputContainerStyle={[localStyles.inputContainerStyle]}
          rightAccessory={searchTerm && rightAccessory}
        />
      </View>
    </View>
  );
}
export function ModalHeader({
  isLeftIcon,
  onPressBack,
  isHideBack,
  total,
  rightIcon,
  onPressRightIcon,
}) {
  const navigation = useNavigation();
  const colors = useSelector(state => state.theme.theme);

  const goBack = () => navigation.goBack();
  return (
    <View style={[localStyles.container, {backgroundColor: commonColor.white}]}>
      <TouchableOpacity style={[styles.p10]} onPress={onPressBack || goBack}>
        {!isHideBack && <XClose />}
      </TouchableOpacity>
      {!!isLeftIcon && isLeftIcon}
      <View style={[styles.flexCenter, styles.mh16]}>
        {!!total && (
          <CText
            lineHeight={28}
            numberOfLines={1}
            color={commonColor.grayScale9}
            fontWeight={'600'}
            type={'S18'}>
            {total}
          </CText>
        )}
      </View>
      <TouchableOpacity
        style={[localStyles.postText, {backgroundColor: colors.gray50}]}
        onPress={onPressRightIcon}>
        <CText lineHeight={20} color={colors.gray700} type={'m14'}>
          Постлох
        </CText>
      </TouchableOpacity>
    </View>
  );
}
export function AppBarWithSearchNews({
  onPressBack,
  setIsFocused,
  inPutRef,
  onSearchtext,
}) {
  const navigation = useNavigation();
  const goBack = () => navigation.goBack();

  const [searchTerm, setSearchTerm] = useState('');

  const rightAccessory = () => {
    return (
      <TouchableOpacity
        onPress={() => {
          setSearchTerm('');
        }}
        style={[{padding: 2}]}>
        <XClose width={20} height={20} />
      </TouchableOpacity>
    );
  };

  const onChangedText = text => {
    setSearchTerm(text);
    onSearchtext(text);
  };
  return (
    <View
      style={[
        localStyles.containerWithUser,
        {backgroundColor: commonColor.white},
      ]}>
      <TouchableOpacity style={[styles.p8]} onPress={onPressBack || goBack}>
        {<ArrowLeft />}
      </TouchableOpacity>
      <View style={{flex: 1}}>
        <CInput
          _onFocus={() => setIsFocused(true)}
          fieldRef={inPutRef}
          placeHolder={'Хайлт хийх'}
          _value={searchTerm}
          autoCapitalize={'none'}
          toGetTextFieldValue={text => onChangedText(text)}
          inputBoxStyle={[localStyles.inputBoxStyle]}
          inputContainerStyle={[localStyles.inputContainerStyle]}
          rightAccessory={searchTerm && rightAccessory}
        />
      </View>
    </View>
  );
}
export function AppBarCustom({headername, leftIcon = true, type = 'custom'}) {
  const navigation = useNavigation();
  const goBack = () => navigation.goBack();

  return (
    <View
      style={[
        localStyles.containerTimebook,
        {
          backgroundColor: colors.white,
          height: type == 'custom' ? moderateScale(64) : moderateScale(70),
        },
      ]}>
      <View style={[styles.rowStart]}>
        {leftIcon && (
          <TouchableOpacity
            onPress={goBack}
            style={[styles.center, styles.mr8, {height: 40, width: 40}]}>
            <Chevron_Left />
          </TouchableOpacity>
        )}
        <CText
          lineHeight={25}
          color={'#0B0C15'}
          type={type == 'custom' ? 's16' : 's20'}
          fontWeight={'600'}>
          {headername}
        </CText>
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  container: {
    ...styles.rowSpaceBetween,
    ...styles.ph8,
    ...styles.pb8,
    ...styles.pt4,
    borderBottomWidth: moderateScale(0.5),
    borderColor: commonColor.gray100,
  },
  containerCHeader: {
    ...styles.rowSpaceBetween,
    ...styles.ph8,
    ...styles.pb8,
    ...styles.pt4,
    borderColor: commonColor.gray100,
  },
  containerWithUser: {
    ...styles.rowSpaceBetween,
    ...styles.pb10,
    ...styles.ph16,
    ...styles.pt4,
    borderBottomWidth: moderateScale(0.5),
    borderColor: commonColor.gray100,
  },
  containerTimebook: {
    ...styles.rowSpaceBetween,
    ...styles.ph24,
  },
  containerWithUserAdver: {
    ...styles.rowSpaceBetween,
    ...styles.pb10,
    ...styles.ph8,
    ...styles.pt4,
  },

  // main appbar style
  loggedInContainer: {
    ...styles.rowSpaceBetween,
    ...styles.ph16,
    ...styles.pt4,
    ...styles.pb16,
    backgroundColor: commonColor.white,
    borderBottomLeftRadius: moderateScale(16),
    borderBottomRightRadius: moderateScale(16),
  },
  avatar: {
    height: moderateScale(48),
    width: moderateScale(48),
    borderRadius: moderateScale(100),
  },
  // main appbar not logged in style
  notLoggedContainerStyle: {
    ...styles.rowSpaceBetween,
    ...styles.ph16,
    ...styles.pt4,
    ...styles.pb16,
    borderBottomLeftRadius: moderateScale(16),
    borderBottomRightRadius: moderateScale(16),
  },
  // main appbar actions styles
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingRight: moderateScale(16),
  },
  dropdown: {
    marginTop: moderateScale(120),
    borderRadius: moderateScale(8),
    paddingVertical: 10,
    shadowColor: 'rgba(255, 255, 255, 0.32)',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 5,
  },
  dropdownItem: {
    ...styles.rowStart,
    ...styles.ph12,
    ...styles.pv10,
    borderBottomWidth: moderateScale(1),
    borderBottomColor: 'rgba(0, 0, 0, 0.04)',
  },
  dropdownItemLast: {
    ...styles.rowStart,
    ...styles.ph12,
    ...styles.pv10,
    borderBottomColor: 'rgba(0, 0, 0, 0.04)',
  },
  //ads
  postText: {
    ...styles.ph16,
    ...styles.pv4,
    borderRadius: moderateScale(9999),
  },

  inputContainerStyle: {
    borderWidth: moderateScale(0),
    borderRadius: moderateScale(999),
    height: moderateScale(40),
    backgroundColor: commonColor.gray100,
    width: '100%',
  },
  button: {
    borderRadius: moderateScale(8),
  },
  typingCommentSection: {},
  inputBoxStyle: {
    ...styles.ml5,
  },

  // advertising style
  redDot: {
    width: 6,
    height: 6,
    backgroundColor: commonColor.red500,
    borderRadius: 999,
    top: 8,
    position: 'absolute',
    right: 8,
  },

  //time book styles
  iconContainer: {
    borderRadius: moderateScale(10),
    borderWidth: moderateScale(1),
    ...styles.p8,
    width: moderateScale(44),
    height: moderateScale(44),
    ...styles.center,
  },

  notificationDotStyle: {
    width: 8,
    height: 8,
    borderRadius: moderateScale(100),
    position: 'absolute',
    top: 1,
    right: 2,
  },
});
