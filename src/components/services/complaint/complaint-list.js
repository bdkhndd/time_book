import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../../common/CText';
import {UserHeader} from '../../profile/user-header';
import {moderateScale} from '../../../common/constants';
import {styles} from '../../../themes';
import Spacer from '../../../common/spacer';
import {useSelector} from 'react-redux';

const ListComplainComponent = ({item, index, onpress}) => {
  const colors = useSelector(state => state.theme.theme);
  const {title, Herder, created_at, Category} = item;

  return (
    <TouchableOpacity
      onPress={onpress}
      key={index}
      style={[localStyles.container]}>
      <UserHeader user={Herder} created_at={created_at} dots={false} />
      <View style={[styles.ph16]}>
        <Spacer height={4} />
        <CText
          fontWeight={'400'}
          lineHeight={20}
          color={colors.gray800}
          type={'r14'}>
          Малчин өрх бүр өвөлжөө, хаваржаан дахь малын хашаа, хороо, саравч,
          худаг, уст цэгээ сэргээн засварлах, шинэ худаг барьж байгуулах,
          бэлчээрийн ургамал хамгааллын ажилд дэмжлэг үзүүлж ажилласан.
        </CText>
      </View>

      <Spacer height={12} />
      <View style={[styles.ph16, styles.rowStart, styles.pv10]}>
        <View
          style={[
            localStyles.dot,
            {
              backgroundColor: 'green',
            },
          ]}
        />
        <CText fontWeight={'400'} type={'r12'}>
          {Category.directory_name}
        </CText>
      </View>
    </TouchableOpacity>
  );
};

export default ListComplainComponent;

const localStyles = StyleSheet.create({
  container: {
    backgroundColor: 'white',

    borderRadius: moderateScale(12),
  },
  dot: {
    width: moderateScale(8),
    height: moderateScale(8),
    borderRadius: moderateScale(999),
    ...styles.mr8,
  },
});
