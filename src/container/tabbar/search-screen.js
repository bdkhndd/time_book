import {FlatList, StyleSheet} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import CSafeAreaView from '../../components/common/CSafeAreaView';
import {styles} from '../../themes';

import {AppBarWithSearch, CHeader} from '../../components/common/CHeader';
import NotificationCard from '../../components/card/notification-card';
import {View} from 'react-native';
import CText from '../../components/common/CText';
import {moderateScale} from '../../common/constants';
import {useSelector} from 'react-redux';
import CEmpty from '../../components/common/CEmpty';
import {NotificationData} from '../../common/test';
import NotificationModal from '../../components/models/notification-modal';
import {ClockHistory, Frame, XClose, XClosegray} from '../../assets/svgs';
import {
  clearSearchHistory,
  deleteSearchHistoryItem,
  getSearchHistory,
} from '../../utils/asyncstorage';
import {TouchableOpacity} from 'react-native';

export default function SearchScreen({navigation, route}) {
  const colors = useSelector(state => state.theme.theme);
  const actionSheetRef = useRef(null);
  const [state, setState] = useState(null);
  const [isFocused, setIsFocused] = useState(false);
  const [history, setHistory] = useState([]);
  const inputRef = useRef(null);
  const handlePressDots = item => {
    setState(item);
    actionSheetRef.current?.show();
  };
  useEffect(() => {
    // Fetch search history on component mount
    const fetchHistory = async () => {
      const history = await getSearchHistory();
      setHistory(history);
    };
    inputRef.current?.focus();

    fetchHistory();
  }, []);

  const handleClearHistory = async () => {
    await clearSearchHistory();
    setHistory([]);
  };

  const handleDeleteHistory = async (item, index) => {
    const updatedHistory = history.filter(
      (item, itemIndex) => itemIndex !== index,
    );
    setHistory(updatedHistory); // Update the state after deletion
    await deleteSearchHistoryItem(item); // Optionally clear history from storage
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
  const renderHistory = ({item, index}) => {
    return (
      <TouchableOpacity
        key={index}
        style={[
          styles.rowSpaceBetween,
          styles.ph16,
          styles.pv8,
          {borderBottomWidth: moderateScale(1), borderColor: colors.gray100},
        ]}>
        <View style={styles.rowStart}>
          <View
            style={[
              styles.p10,
              styles.mr8,
              {
                backgroundColor: colors.gray50,
                borderRadius: moderateScale(999),
              },
            ]}>
            <ClockHistory />
          </View>
          <CText style={styles.historyItem}>{item}</CText>
        </View>
        <TouchableOpacity onPress={() => handleDeleteHistory(item, index)}>
          <XClosegray />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };
  const renderItm = (
    <FlatList
      data={history}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderHistory}
      style={{backgroundColor: colors.white}}
      ListHeaderComponent={
        <>
          {history.length !== 0 ? (
            <View
              style={[
                styles.ph16,
                styles.pv10,
                {
                  borderBottomWidth: moderateScale(1),
                  borderColor: colors.gray100,
                },
              ]}>
              <CText lineHeight={20} color={colors.gray950} type={'m14'}>
                Сүүлд хайсан хайлтууд
              </CText>
            </View>
          ) : null}
        </>
      }
    />
  );
  return (
    <CSafeAreaView style={[localStyles.root, {backgroundColor: colors.gray50}]}>
      <AppBarWithSearch setIsFocused={setIsFocused} inPutRef={inputRef} />
      <View style={{flex: 1, backgroundColor: colors.gray50}}>
        {isFocused && history.length == 0 ? (
          <View style={{flex: 0.6}}>
            <CEmpty icon={<Frame />} text={'Одоогоор хайлт хийгдээгүй байна'} />
          </View>
        ) : (
          renderItm
        )}
      </View>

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
