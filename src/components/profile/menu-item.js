import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {useSelector} from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import CText from '../common/CText';
import {styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import {ChevronRight} from '../../assets/svgs';

const MenuItem = ({item, index, handlePressItems}) => {
  const colors = useSelector(state => state.theme.theme);
  const {name, icon, gradientColor, status, disable, route} = item;

  return (
    <>
      <TouchableOpacity
        key={index}
        disabled={disable}
        onPress={() => handlePressItems(route)}
        style={[
          localStyles.itemStyle,
          {
            backgroundColor: colors.white,
          },
        ]}>
        <View style={[styles.rowStart]}>
          <LinearGradient colors={gradientColor} style={[localStyles.icon]}>
            {icon}
          </LinearGradient>
          <View style={[styles.pl12]}>
            <CText
              color={!status ? colors.gray900 : colors.red500}
              type={'s14'}>
              {name}
            </CText>
          </View>
        </View>

        <View style={[localStyles.icon]}>
          <ChevronRight width={20} height={20} />
        </View>
      </TouchableOpacity>
    </>
  );
};

export default MenuItem;

const localStyles = StyleSheet.create({
  icon: {
    width: 40,
    height: 40,
    ...styles.center,
    borderRadius: moderateScale(999),
  },
  itemStyle: {
    ...styles.rowSpaceBetween,
    ...styles.mb4,
    ...styles.ph12,
    ...styles.pv8,
    borderRadius: moderateScale(12),
    shadowColor: 'rgba(105, 121, 142, 0.04)',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 3,
  },
});
