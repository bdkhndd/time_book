import {View} from 'react-native';
import React from 'react';
import {useSelector} from 'react-redux';
import CText from './CText';
import {EmptyNotification} from '../../assets/svgs';
import {styles} from '../../themes';

const CEmpty = ({icon, text}) => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <View style={[styles.flexCenter, {backgroundColor: colors.gray50}]}>
      <View style={styles.pb10}>{icon ? icon : <EmptyNotification />}</View>
      <CText
        color={colors.gray700}
        align={'center'}
        lineHeight={24}
        fontWeight={'400'}
        type={'r16'}>
        {text ? text : 'Танд одоогоор мэдэгдэл\nирээгүй байна'}
      </CText>
    </View>
  );
};

export default CEmpty;
