// Library Imports
import {FlatList, View} from 'react-native';
import React from 'react';

// Redux
import {useSelector} from 'react-redux';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {CHeader} from '../../../../components/common/CHeader';
import {styles} from '../../../../themes';
import {sos_data} from '../../../../common/test';
import NoosComponent from '../../../../components/services/bonus/noos-component';
import {moderateScale} from '../../../../common/constants';
import CText from '../../../../components/common/CText';
import Spacer from '../../../../common/spacer';
import {NoosEmpty} from '../../../../assets/svgs';

export default function NoosScreen({navigation}) {
  const colors = useSelector(state => state.theme.theme);

  // navigation to survey detail questions
  const handlePress = () => {};

  const renderList = () => {
    return <NoosComponent />;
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

  // rendering renderEmpty
  const renderEmpty = (
    <View style={[styles.flexCenter]}>
      <NoosEmpty />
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
  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Ноос'} />
      {sos_data ? mainrender : renderEmpty}
    </CSafeAreaView>
  );
}
