import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import CText from '../common/CText';
import {useSelector} from 'react-redux';
import {styles} from '../../themes';
import {Lock2} from '../../assets/svgs';
import {moderateScale} from '../../common/constants';

const LessonListCard = ({onPress, data, index, isSelected}) => {
  const {title} = data;

  console.log(isSelected);

  const colors = useSelector(state => state.theme.theme);
  const [state, setState] = useState({
    isSelect: true,
    index: index,
    count: index,
  });

  return (
    // onpress
    <TouchableOpacity
      onPress={onPress}
      style={[
        localStyles.lessonList,
        {
          borderColor: colors.gray100,
          backgroundColor: isSelected ? colors.primary700 : colors.white,
        },
      ]}>
      <View style={[styles.rowStart]}>
        <View
          style={[
            localStyles.countStyle,
            {backgroundColor: colors.white, borderColor: colors.gray100},
          ]}>
          <CText
            color={colors.gray950}
            lineHeight={20}
            fontWeight={'600'}
            type={'s14'}>
            {state?.index + 1}
          </CText>
        </View>
        <View>
          <CText
            color={isSelected ? colors.white : colors.gray950}
            lineHeight={20}
            fontWeight={'600'}
            type={'s14'}>
            {title}
          </CText>
          <CText color={colors.gray500} fontWeight={'400'} type={'r12'}>
            04:00
          </CText>
        </View>
      </View>
      <Lock2 />
    </TouchableOpacity>
  );
};

export default LessonListCard;

const localStyles = StyleSheet.create({
  lessonList: {
    ...styles.rowSpaceBetween,
    ...styles.p12,
    borderWidth: moderateScale(1),
    borderRadius: moderateScale(12),
  },
  countStyle: {
    ...styles.center,
    ...styles.mr12,
    width: moderateScale(40),
    height: moderateScale(40),
    borderWidth: moderateScale(1.28),
    borderRadius: moderateScale(999),
  },
});
