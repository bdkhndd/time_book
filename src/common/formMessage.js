import React from 'react';
import CText from '../components/common/CText';
import {View} from 'react-native';
import {InfoCircleRed} from '../assets/svgs';
import {styles} from '../themes';

export function requiredMessage(text) {
  return (
    <View style={[styles.rowStart]}>
      <View style={styles.mr5}>
        <InfoCircleRed />
      </View>
      <CText fontWeight={'400'} type={'r12'} color={'#F04438'}>
        {text || 'Заавал бөглөнө үү'}
      </CText>
    </View>
  );
}
