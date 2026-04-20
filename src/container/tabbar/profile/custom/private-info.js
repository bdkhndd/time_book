import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {useSelector} from 'react-redux';
import {CHeader} from '../../../../components/common/CHeader';
import {styles} from '../../../../themes';
import CText from '../../../../components/common/CText';
import CustomButton from '../../../../components/common/CustomButton';
import {moderateScale} from '../../../../common/constants';
import FastImage from 'react-native-fast-image';
import {Edit2} from '../../../../assets/svgs';
import Spacer from '../../../../common/spacer';
import ScrollInfo from '../../../../components/profile/privacy-component/scroll-info';

export default function PrivateInfo() {
  const colors = useSelector(state => state.theme.theme);

  const renderBody = (
    <View style={[localStyles.insideContainer]}>
      <Spacer height={20} />
      <View style={[localStyles.imageContainer]}>
        <View style={[localStyles.AvatarContainer]}>
          <FastImage
            style={localStyles.avatarStyle}
            source={require('../../../../assets/image/Card.png')}
            resizeMode={FastImage.resizeMode.cover}
          />
          <View style={[localStyles.editContainer]}>
            <Edit2 />
          </View>
        </View>
        <Spacer height={10} />
        <CText
          color={colors.black}
          fontWeight={'600'}
          lineHeight={24}
          type={'s16'}>
          Б. Амгаланбаатар
        </CText>
      </View>
      <Spacer height={20} />

      <ScrollInfo />
      <View style={[styles.p16, {backgroundColor: colors.gray50}]}>
        <CustomButton
          backgroundColor={colors.primary700}
          title={'Мэдээлэл хадгалах'}
          textColor={colors.white}
          type={'s16'}
          containerStyle={[localStyles.buttonContainerStyle]}
          //   onPressButton={handlePressCreateTour}
        />
      </View>
    </View>
  );
  return (
    <CSafeAreaView>
      <CHeader total={'Хувийн мэдээлэл'} />
      <FlatList
        ListHeaderComponent={renderBody}
        contentContainerStyle={[
          {
            backgroundColor: colors.gray50,
          },
        ]}
      />
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  insideContainer: {
    backgroundColor: 'white',
  },
  buttonContainerStyle: {
    height: moderateScale(48),
  },
  avatarStyle: {
    height: moderateScale(120),
    width: moderateScale(120),
    borderRadius: moderateScale(999),
    // zIndex: 2,
  },
  imageContainer: {
    ...styles.center,
  },
  AvatarContainer: {
    borderRadius: moderateScale(999),
  },
  editContainer: {
    backgroundColor: 'black',
    position: 'absolute',
    opacity: 0.4,
    right: 0,
    left: 0,
    height: moderateScale(28),
    zIndex: 2,
    bottom: 0,
    ...styles.center,
  },
});
