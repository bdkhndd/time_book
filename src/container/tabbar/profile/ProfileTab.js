// Library Imports
import {FlatList, View} from 'react-native';
import React from 'react';

// Redux
import {useSelector} from 'react-redux';
import Spacer from '../../../common/spacer';
import {commonColor, styles} from '../../../themes';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import SettingsList from '../../../components/timebook/profile/custom/settings-list';
import RecentService from '../../../components/timebook/profile/custom/recent-service';
import ProfileHeader from '../../../components/timebook/profile/custom/profile-header';

export default function ProfileTab({navigation}) {
  const colors = useSelector(state => state.theme.theme);

  // render list with token body
  const renderScreenWithToken = (
    <FlatList
      keyExtractor={(item, index) => index.toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.p20]}
      ListHeaderComponent={
        <>
          <ProfileHeader />
          <Spacer height={10} />
          <RecentService />
          <Spacer height={10} />
          <SettingsList />
        </>
      }
    />
  );

  // render main section
  return (
    <CSafeAreaView style={[{backgroundColor: commonColor.white}]}>
      <View style={[styles.flex, {backgroundColor: colors.white}]}>
        {renderScreenWithToken}
      </View>
    </CSafeAreaView>
  );
}
