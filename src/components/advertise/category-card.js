import {StyleSheet, View} from 'react-native';
import React from 'react';
import {TouchableOpacity} from 'react-native';
import Spacer from '../../common/spacer';
import CText from '../common/CText';
import {styles} from '../../themes';
import {useSelector} from 'react-redux';
import {deviceWidth, moderateScale} from '../../common/constants';
import {SCategory} from '../../utils/shortDate';

const CategoryCard = ({index, data, onPress}) => {
  const colors = useSelector(state => state.theme.theme);

  const {name, id, total_post, sorted_id} = data;

  return (
    <TouchableOpacity
      key={id}
      onPress={() => onPress(sorted_id)}
      style={[
        localStyles.container,
        index == 0 && styles.ml16,
        {
          backgroundColor: colors.white,
        },
      ]}>
      <View style={[localStyles.innerStyle]}>
        {SCategory(name)}
        <Spacer height={8} />
        <CText
          align={'center'}
          color={colors.gray900}
          numberOfLines={1}
          type={'s12'}>
          {name}
        </CText>
        <Spacer height={4} />
        <CText
          style={localStyles.text}
          align={'center'}
          color={colors.gray500}
          numberOfLines={1}
          lineHeight={12}
          type={'r10'}>
          {total_post} зар
        </CText>
      </View>
    </TouchableOpacity>
  );
};

export default CategoryCard;

const localStyles = StyleSheet.create({
  container: {
    ...styles.mr8,
    width: deviceWidth / 3,
    borderRadius: moderateScale(16),
  },
  innerStyle: {
    ...styles.center,
    ...styles.ph12,
    ...styles.pt16,
    ...styles.pb20,
  },
  text: {
    textTransform: 'uppercase',
  },
});
