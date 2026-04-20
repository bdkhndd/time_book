import {StyleSheet, View, FlatList, TouchableOpacity} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import Spacer from '../../common/spacer';
import {useSelector} from 'react-redux';
import {deviceWidth, moderateScale} from '../../common/constants';
import {styles} from '../../themes';
import {VerificationStatus} from '../../common/test';
import LinearGradient from 'react-native-linear-gradient';
import {IconVerify} from '../../assets/svgs';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';

const RegistrationVerification = () => {
  const navigation = useNavigation();
  const colors = useSelector(state => state.theme.theme);

  const onPressVerify = route => {
    navigation.navigate(StackNav.Dan);
  };

  const renderItems = ({item, index}) => {
    const {name, icon, gradientColor, verify, route} = item;
    return (
      <TouchableOpacity
        onPress={() => onPressVerify(route)}
        key={index}
        style={[
          localStyles.itemStyle,
          {backgroundColor: colors.white, borderColor: colors.gray100},
        ]}>
        <View style={{width: 65}}>
          <LinearGradient colors={gradientColor} style={localStyles.iconStyle}>
            {icon}
          </LinearGradient>
          {verify && (
            <View style={localStyles.verify}>
              <IconVerify />
            </View>
          )}
        </View>
        <Spacer height={16} />
        <CText
          fontWeight={'600'}
          lineHeight={20}
          type={'s13'}
          color={colors.gray900}>
          {name}
        </CText>
      </TouchableOpacity>
    );
  };
  return (
    <>
      <CText
        style={{textTransform: 'uppercase'}}
        lineHeight={12}
        type={'r10'}
        fontWeight={'600'}>
        Бүртгэл баталгаажуулалт
      </CText>
      <Spacer height={12} />
      <FlatList
        data={VerificationStatus}
        renderItem={renderItems}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        horizontal={true}
      />
    </>
  );
};

export default RegistrationVerification;

const localStyles = StyleSheet.create({
  itemStyle: {
    width: deviceWidth / 2 - 24,
    ...styles.mr8,
    ...styles.p25,
    ...styles.selfStart,
    borderRadius: moderateScale(16),
    borderWidth: moderateScale(1),
    shadowColor: 'rgba(105, 121, 142, 0.04)', // The shadow color from the screenshot
    shadowOffset: {width: 0, height: 1}, // X = 0, Y = 1
    shadowOpacity: 1, // Full opacity
    shadowRadius: 2, // Blur = 2
    elevation: 3,
  },
  iconStyle: {
    ...styles.center,
    height: moderateScale(48),
    width: moderateScale(48),
    borderRadius: moderateScale(999),
  },
  verify: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderRadius: moderateScale(999),
  },
});
