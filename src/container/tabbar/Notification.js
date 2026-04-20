import {FlatList, StyleSheet} from 'react-native';
import React, {useRef, useState} from 'react';
import CSafeAreaView from '../../components/common/CSafeAreaView';
import {styles} from '../../themes';

import {CHeader} from '../../components/common/CHeader';
import NotificationCard from '../../components/card/notification-card';
import {View} from 'react-native';
import CText from '../../components/common/CText';
import {moderateScale} from '../../common/constants';
import {useSelector} from 'react-redux';
import {NotificationData} from '../../common/test';
import NotificationModal from '../../components/models/notification-modal';

export default function Notification({navigation, route}) {
  const colors = useSelector(state => state.theme.theme);
  const actionSheetRef = useRef(null);
  const [state, setState] = useState(null);

  const handlePressDots = item => {
    setState(item);
    actionSheetRef.current?.show();
  };
  const renderNotification = ({item, index}) => {
    return (
      <NotificationCard
        itm={item}
        index={index}
        onPressDots={handlePressDots}
      />
    );
  };
  const renderNotificationList = (
    <FlatList
      data={NotificationData}
      renderItem={renderNotification}
      keyExtractor={(item, index) => index.toString()}
      showsVerticalScrollIndicator={true}
      style={{backgroundColor: colors.gray50}}
      ListHeaderComponent={
        <>
          <View
            style={[
              localStyles.headerTitle,
              {
                borderColor: colors.gray100,
                backgroundColor: colors.white,
              },
            ]}>
            <CText lineHeight={20} color={colors.gray950} type={'m14'}>
              Шинээр
            </CText>
          </View>
        </>
      }
    />
  );
  return (
    <CSafeAreaView style={[localStyles.root, {backgroundColor: colors.gray50}]}>
      <CHeader total={'Мэдэгдлүүд'} />
      {renderNotificationList}
      {/* <CEmpty /> */}
      <NotificationModal SheetRef={actionSheetRef} item={state} />
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },

  headerTitle: {
    ...styles.ph16,
    ...styles.pv10,
    ...styles.rowStart,
    borderBottomWidth: moderateScale(1.28),
  },
});
