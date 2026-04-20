// Library Imports
import {FlatList, View} from 'react-native';
import React from 'react';

// style and reduxs
import {useSelector} from 'react-redux';
import {styles} from '../../../themes';
import CText from '../../../components/common/CText';
import {InfoData} from '../../../common/test';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import Spacer from '../../../common/spacer';

// rendering main return ----------------------------------------------------------------------------
export default function OurCompany({navigation}) {
  const colors = useSelector(state => state.theme.theme);

  const renderDropDownList = ({item, index}) => {
    return (
      <>
        <View style={styles.rowSpaceBetween}>
          <CText
            color={colors.gray950}
            fontWeight={'600'}
            type={'s16'}
            lineHeight={24}>
            {item.name}
          </CText>
        </View>
        <>
          <Spacer height={20} />
          <CText
            type={'r14'}
            color={colors.gray700}
            fontWeight={'400'}
            lineHeight={20}>
            {item.des}
          </CText>
        </>
        <Spacer height={20} />
      </>
    );
  };
  // rendering main
  return (
    <CSafeAreaView style={[styles.flex, {backgroundColor: colors.white}]}>
      <CHeader total={'Түгээмэл асуулт хариулт'} />
      <FlatList
        data={InfoData}
        renderItem={renderDropDownList}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.p16}
      />
    </CSafeAreaView>
  );
}
