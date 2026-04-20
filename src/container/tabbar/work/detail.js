import {FlatList, View} from 'react-native';
import React from 'react';
import {useSelector} from 'react-redux';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import {styles} from '../../../themes';
import JobCard from '../../../components/work/job-card';
import JobBottom from '../../../components/work/job-detail-bottom';
import Spacer from '../../../common/spacer';

export default function WorkDetail({navigation, route}) {
  const colors = useSelector(state => state.theme.theme);

  return (
    <CSafeAreaView style={[styles.flex, {backgroundColor: colors.gray50}]}>
      <CHeader total={'Ажлын зар дэлгэрэнгүй'} />
      <FlatList
        style={[styles.flex, {backgroundColor: colors.gray50}]}
        contentContainerStyle={[styles.p16]}
        ListHeaderComponent={
          <>
            <JobCard data={route?.params} />
            <Spacer height={16} />
            <JobBottom data={route?.params} />
          </>
        }
      />
      <View></View>
    </CSafeAreaView>
  );
}
