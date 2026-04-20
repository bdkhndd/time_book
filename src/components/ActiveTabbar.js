import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import CText from './common/CText';
import {moderateScale} from '../common/constants';
import {commonColor, styles} from '../themes';

const ActiveTabbar = ({fValue, SValue, onTabValue}) => {
  const [activeTab, setActiveTab] = useState(fValue);
  const equalToCome = activeTab === fValue;
  const equalToToCame = activeTab === SValue;
  const handleTabPress = tab => {
    setActiveTab(tab);
    onTabValue(tab);
  };
  return (
    <View style={[localStyles.topContainer]}>
      <TouchableOpacity
        onPress={() => handleTabPress(fValue)}
        style={[
          localStyles.topButtonActive,
          equalToCome && localStyles.activeTab,
        ]}>
        <CText
          type={'m14'}
          color={equalToCome ? commonColor.green500 : commonColor.grayScale700}
          style={[styles.pl5]}>
          Ирэх жуулчин
        </CText>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => handleTabPress(SValue)}
        style={[
          localStyles.topButtonActive,
          equalToToCame && localStyles.activeTab,
        ]}>
        <CText
          type={'m14'}
          color={
            equalToToCame ? commonColor.green500 : commonColor.grayScale700
          }
          style={styles.pl5}>
          Ирсэн жуулчин
        </CText>
      </TouchableOpacity>
    </View>
  );
};

export default ActiveTabbar;

const localStyles = StyleSheet.create({
  social: {
    borderRadius: moderateScale(999),
    borderWidth: moderateScale(1),
    ...styles.p12,
    ...styles.ml10,
    borderColor: commonColor.grayScale200,
  },
  topContainer: {
    ...styles.rowSpaceBetween,
    borderWidth: moderateScale(1),
    borderColor: commonColor.grayScale1,
  },

  topButtonActive: {
    ...styles.flexCenter,
    ...styles.rowCenter,
    ...styles.pv10,
    height: moderateScale(44),
    borderRightColor: commonColor.red50,
    borderRightWidth: moderateScale(1),
    backgroundColor: commonColor.grayScale50,
  },

  activeTab: {
    ...styles.flexCenter,
    ...styles.rowCenter,
    ...styles.pv10,
    backgroundColor: commonColor.white,
  },
});
