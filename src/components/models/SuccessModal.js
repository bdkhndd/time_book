// Libraries import
import React from 'react';
import {Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';

// Local import
import {deviceWidth, getHeight, moderateScale} from '../../common/constants';
import strings from '../../i18n/strings';
import {commonColor, styles} from '../../themes';
import CButton, {CButtonCommon} from '../common/CButton';
import CText from '../common/CText';
import {Modal_succes} from '../../assets/svgs';
import Spacer from '../../common/spacer';

const SuccessModal = props => {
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
          style={[localStyles.root, {backgroundColor: colors.inputBg}]}>
          <View style={[styles.ph25]}>
            {!!itemImage ? (
              itemImage
            ) : colors.dark ? (
              <Modal_succes style={styles.selfCenter} />
            ) : (
              <Modal_succes style={styles.selfCenter} />
            )}
            <Spacer height={16} />
            <CText
              lineHeight={24}
              fontWeight={'600'}
              type={'s16'}
              color={colors.gray950}
              align={'center'}>
              {!!headerTitle ? headerTitle : strings.congratulations}
            </CText>
            <CText
              color={colors.gray600}
              type={'r14'}
              lineHeight={20}
              fontWeight={'400'}
              align={'center'}
              style={styles.mt10}>
              {!!subTitle ? subTitle : strings.modalDesc}
            </CText>
            {!!btnText1 && (
              <CButton
                title={btnText1}
                type={'S14'}
                containerStyle={localStyles.signBtnContainer}
                onPress={onPressBtn1}
              />
            )}
            <Spacer height={24} />
            {!!btnText2 && (
              <CButtonCommon
                title={btnText2}
                type={'S14'}
                onPress={onPressBtn2}
                lineHeight={20}
                containerStyle={localStyles.button}
              />
            )}
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const localStyles = StyleSheet.create({
  root: {
    width: deviceWidth - moderateScale(32),
    ...styles.pb24,
    ...styles.pt40,
    ...styles.mh16,
    borderRadius: moderateScale(12),
  },
  modalMainContainer: {
    ...styles.flex,
    ...styles.center,
    backgroundColor: commonColor.modalBg,
  },
  signBtnContainer: {
    ...styles.mt25,
    height: getHeight(45),
    borderRadius: moderateScale(8),
    width: deviceWidth - moderateScale(64),
    ...styles.selfCenter,
  },
  button: {
    height: 48,
  },
});

export default SuccessModal;
