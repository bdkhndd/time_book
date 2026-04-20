// Library Imports
import {FlatList, View} from 'react-native';
import React from 'react';

// Redux
import {useSelector} from 'react-redux';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {CHeader} from '../../../../components/common/CHeader';
import {styles} from '../../../../themes';
import {sos_data} from '../../../../common/test';
import {moderateScale} from '../../../../common/constants';
import CText from '../../../../components/common/CText';
import Spacer from '../../../../common/spacer';
import ArisComponent from '../../../../components/services/bonus/aris-component';
import {ArisEmpty} from '../../../../assets/svgs';

export default function ArisScreen({navigation}) {
  const colors = useSelector(state => state.theme.theme);

  // navigation to survey detail questions
  const handlePress = () => {};

  const renderList = () => {
    return <ArisComponent />;
  };
  const ItemSeparator = () => <View style={{height: moderateScale(16)}} />;

  const renderheader = (
    <>
      <CText color={colors.gray800} lineHeight={24} type={'m16'}>
        Идэвхтэй урамшуулал
      </CText>
      <Spacer height={16} />
    </>
  );

  //render main items

  const mainrender = (
    <FlatList
      data={sos_data}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderList}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={renderheader}
      contentContainerStyle={[
        styles.ph16,
        styles.pt12,
        {backgroundColor: colors.white},
      ]}
    />
  );
  const renderEmpty = (
    <View style={[styles.flexCenter]}>
      <ArisEmpty />
      <Spacer height={91} />
      <CText
        color={colors.gray700}
        lineHeight={24}
        type={'r16'}
        fontWeight={'400'}
        align={'center'}>
        Та урамшуулалд хамрагдаагүй байна.
      </CText>
    </View>
  );
  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Арьс шир'} />
      {sos_data ? mainrender : renderEmpty}
    </CSafeAreaView>
  );
}
