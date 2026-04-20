// Libraries import
import React from 'react';
import {Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import {Modal_IconDark, Modal_IconLight} from '../../assets/svgs';

// Local import
import {deviceWidth, getHeight, moderateScale} from '../../common/constants';
import strings from '../../i18n/strings';
import {commonColor, styles} from '../../themes';
import CButton from '../common/CButton';
import CText from '../common/CText';
import {Arrow_drop_right} from '../../assets/svgs';
import {Modal_succes} from '../../assets/svgs';
import {Modal_fail} from '../../assets/svgs';

const FailModal = props => {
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
    subTitle2,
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
          {!!itemImage ? (
            itemImage
          ) : colors.dark ? (
            <Modal_succes style={styles.selfCenter} />
          ) : (
            <Modal_succes style={styles.selfCenter} />
          )}
          <CText
            type={'s14'}
            color={commonColor.grayScale9}
            align={'center'}
            style={styles.mt10}>
            {!!headerTitle ? headerTitle : strings.congratulations}
          </CText>
          <CText
            color={commonColor.grayScale700}
            type={'r14'}
            align={'center'}
            style={styles.mt10}>
            {!!subTitle ? subTitle : strings.modalDesc}
          </CText>
          <CText
            color={commonColor.grayScale700}
            type={'r14'}
            align={'center'}
            style={styles.mt10}>
            {!!subTitle2 ? subTitle2 : strings.modalDesc}
          </CText>
          {!!btnText1 && (
            <CButton
              title={btnText1}
              type={'S14'}
              containerStyle={localStyles.signBtnContainer}
              onPress={onPressBtn1}
            />
          )}
          {!!btnText2 && (
            <CButton
              title={btnText2}
              type={'S14'}
              color={!!colors.dark ? colors.white : colors.primary}
              bgColor={commonColor.green500}
              containerStyle={localStyles.signBtnContainer}
              onPress={onPressBtn2}
            />
          )}
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const localStyles = StyleSheet.create({
  root: {
    width: deviceWidth - moderateScale(32),
    ...styles.pv25,
    borderRadius: moderateScale(15),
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
});

export default FailModal;
