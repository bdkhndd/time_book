import {FlatList, View} from 'react-native';
import React from 'react';
import {useSelector} from 'react-redux';
import {styles} from '../../../../themes';
import Spacer from '../../../../common/spacer';
import {CHeader} from '../../../../components/common/CHeader';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import ListComplainComponent from '../../../../components/services/complaint/complaint-list';
import ComplaintDetailSecond from '../../../../components/services/complaint/complaint-detail-second';
import StepBy from '../../../../components/services/complaint/step';

export default function ComplaintDetail({route}) {
  const colors = useSelector(state => state.theme.theme);

  // render header
  const renderheader = (
    <>
      <ListComplainComponent item={route?.params} index={1} />
      <Spacer height={12} />
      <ComplaintDetailSecond />
      <Spacer height={12} />
      <StepBy />
    </>
  );

  ///render main inside
  const mainrender = (
    <FlatList
      keyExtractor={(item, index) => index.toString()}
      ListHeaderComponent={renderheader}
      contentContainerStyle={[styles.ph16, styles.pv12]}
    />
  );
  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Өргөдөл, гомдол'} />
      <View style={[{backgroundColor: colors.gray50, flex: 1}]}>
        {mainrender}
      </View>
    </CSafeAreaView>
  );
}
