import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import {SearchNormal} from '../../../assets/svgs';
import {styles} from '../../../themes';
import {useSelector} from 'react-redux';
import {moderateScale} from '../../../common/constants';

const SearchBar = () => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <TouchableOpacity
      style={[localStyles.container, {backgroundColor: colors.gray100}]}>
      <View style={[styles.rowStart]}>
        <View style={[styles.mr8]}>
          <SearchNormal />
        </View>
        <CText
          color={colors.gray600}
          lineHeight={20}
          fontWeight={'400'}
          type={'r14'}>
          Хаяг эсвэл хотын нэрийг оруулна уу
        </CText>
      </View>
    </TouchableOpacity>
  );
};

export default SearchBar;

const localStyles = StyleSheet.create({
  container: {
    borderRadius: moderateScale(10),
    // height: moderateScale(52),
    ...styles.p16,
  },
});
