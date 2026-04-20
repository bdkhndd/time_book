// Libraries import
import React from 'react';
import {Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import {Modal_IconDark, Modal_IconLight} from '../../assets/svgs';

// Local import
import {deviceWidth, getHeight, moderateScale} from '../../common/constants';
import strings from '../../i18n/strings';
import {commonColor, styles} from '../../themes';
import CButton, {CButtonCommon} from '../common/CButton';
import CText from '../common/CText';
import {Modal_succes} from '../../assets/svgs';
import Spacer from '../../common/spacer';

const LoginModal = props => {
  const colors = useSelector(state => state.theme.theme);
  const {
    visible,
    onPressModalClose,
    btnText1 = false,
    btnText2 = false,
    onPressBtn1,
    onPressBtn2,
    headerTitle,
    subTitle,
    itemImage,
  } = props;
  return (
    <Modal animationType="fade" transparent={true} visible={visible}>
      <TouchableOpacity
        style={localStyles.modalMainContainer}
        activeOpacity={1}
        onPress={onPressModalClose}>
        <TouchableOpacity
          activeOpacity={1}
          style={[localStyles.root, {backgroundColor: colors.backgroundColor}]}>
          <Spacer height={40} />
          <View>
            {!!itemImage ? (
              itemImage
            ) : colors.dark ? (
              <Modal_succes style={styles.selfCenter} />
            ) : (
              <Modal_succes style={styles.selfCenter} />
            )}
          </View>
          {!!headerTitle && (
            <CText
              type={'s14'}
              color={commonColor.grayScale9}
              align={'center'}
              style={styles.mt10}>
              {!!headerTitle ? headerTitle : strings.congratulations}
            </CText>
          )}
          <Spacer height={16} />
          <CText
            color={colors.gray600}
            type={'r14'}
            fontWeight={'400'}
            align={'center'}
            lineHeight={20}>
            {!!subTitle ? subTitle : strings.modalDesc}
          </CText>
          <Spacer height={36} />

          {!!btnText1 && (
            <CButtonCommon
              title={btnText1}
              type={'S14'}
              containerStyle={localStyles.signBtnContainer}
              onPress={onPressBtn1}
              width={deviceWidth - 80}
              bgColor={colors.primary700}
              height={48}
            />
          )}
          <Spacer height={8} />
          {!!btnText2 && (
            <CButtonCommon
              title={btnText2}
              type={'S14'}
              containerStyle={localStyles.signBtnContainer}
              onPress={onPressBtn2}
              active
              width={deviceWidth - 80}
              height={48}
            />
          )}
          <Spacer height={24} />
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const localStyles = StyleSheet.create({
  root: {
    width: deviceWidth - moderateScale(32),
    ...styles.mb30,
    borderRadius: moderateScale(12),
  },
  modalMainContainer: {
    ...styles.flex,
    backgroundColor: commonColor.modalBg,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  signBtnContainer: {
    ...styles.selfCenter,
  },
});

export default LoginModal;
