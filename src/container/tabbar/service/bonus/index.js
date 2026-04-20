// Library Imports
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';

// Redux
import {useSelector} from 'react-redux';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {CHeader} from '../../../../components/common/CHeader';
import {styles} from '../../../../themes';
import CText from '../../../../components/common/CText';
import {deviceWidth, moderateScale} from '../../../../common/constants';
import {Aris, Noos} from '../../../../assets/svgs';
import Spacer from '../../../../common/spacer';
import {StackNav} from '../../../../navigation/NavigationKeys';

export default function Desertification({navigation}) {
  const colors = useSelector(state => state.theme.theme);

  // navigation to survey detail questions
  const handlePressNoos = () => {
    navigation.navigate(StackNav.NoosScreen);
  };

  const handlePressAris = () => {
    navigation.navigate(StackNav.ArisScreen);
  };
  const renderListheader = (
    <View style={[styles.rowSpaceBetween]}>
      <TouchableOpacity
        onPress={handlePressNoos}
        style={[localStyles.container, {backgroundColor: colors.primary700}]}>
        <View style={[{width: moderateScale(64)}, styles.center]}>
          <Noos />
        </View>
        <Spacer height={12} />
        <CText lineHeight={24} color={colors.white} type={'m16'}>
          Ноос
        </CText>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={handlePressAris}
        style={[localStyles.container, {backgroundColor: colors.primary700}]}>
        <View style={[{width: moderateScale(64)}, styles.center]}>
          <Aris />
        </View>
        <Spacer height={12} />
        <CText lineHeight={24} color={colors.white} type={'m16'}>
          Арьс шир
        </CText>
      </TouchableOpacity>
    </View>
  );

  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Урамшуулал'} />
      <FlatList
        style={[styles.ph16, styles.pt12, {backgroundColor: colors.white}]}
        ListHeaderComponent={renderListheader}
      />
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  container: {
    width: deviceWidth / 2 - moderateScale(22),
    borderRadius: moderateScale(12),
    height: moderateScale(140),
    ...styles.center,
  },
});
