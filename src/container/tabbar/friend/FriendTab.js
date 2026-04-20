// Library Imports
import {StyleSheet, View} from 'react-native';
import React from 'react';

// General usage imports

// Redux
import {styles} from '../../../themes';
import {useSelector} from 'react-redux';
import TopHeader from '../../../components/common/TopHeader';

// rendering main return ----------------------------------------------------------------------------
export default function FriendTab({navigation}) {
  const colors = useSelector(state => state.theme.theme);

  return (
    <CSafeAreaView
      style={[localStyles.root, {backgroundColor: colors.backgroundColor}]}>
      <TopHeader />
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
});
