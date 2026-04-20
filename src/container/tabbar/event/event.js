import {StyleSheet, View, FlatList} from 'react-native';
import React, {useRef, useState} from 'react';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import {useSelector} from 'react-redux';
import {styles} from '../../../themes';
import {Filter_lines, Frame01} from '../../../assets/svgs';
import EventCard from '../../../components/card/EventCard';
import CText from '../../../components/common/CText';
import EventHorizantalCard from '../../../components/card/event-horizantal-card';
import CEmpty from '../../../components/common/CEmpty';
import {EventSheet} from '../../../components/models/CModalsSheet';
import {StackNav} from '../../../navigation/NavigationKeys';
import {useGetEventHighlight, useGetEventList} from '../../../api/event';

const EventAll = ({navigation}) => {
  const colors = useSelector(state => state.theme.theme);
  const actionSheetRef = useRef(null);
  const [state, setState] = useState(null);
  const {event, eventError, eventFetcher, eventLoading} = useGetEventList();

  const handlePressRightIcon = () => {
    actionSheetRef.current?.show();
  };

  const handlePressEventDetail = item => {
    navigation.navigate(StackNav.EventDetail, item);
  };

  // lists
  const renderItems = ({item, index}) => {
    return (
      <EventCard onPressEvent={() => handlePressEventDetail(item)} itm={item} />
    );
  };

  //rnder renderVertical
  const renderVertical = ({item, index}) => {
    return (
      <View style={[styles.ph16]}>
        <EventHorizantalCard
          onPressCard={() => handlePressEventDetail(item)}
          event={item}
        />
      </View>
    );
  };
  // render body container
  const renderBody = (
    <FlatList
      ListHeaderComponent={
        <>
          <View style={[styles.ph16, styles.pt16, styles.pb12]}>
            <CText
              lineHeight={28}
              fontWeight={'600'}
              type={'s18'}
              color={colors.gray950}>
              Онцлох
            </CText>
          </View>
          <FlatList
            data={event}
            renderItem={renderItems}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            horizontal
            style={[styles.pl16]}
          />
        </>
      }
      ListFooterComponent={
        <FlatList
          data={event}
          renderItem={renderVertical}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={[styles.ph16, styles.pt16, styles.pb12]}>
              <CText
                lineHeight={28}
                fontWeight={'600'}
                type={'s18'}
                color={colors.gray950}>
                Бусад арга хэмжээ
              </CText>
            </View>
          }
        />
      }
    />
  );

  return (
    <CSafeAreaView style={[localStyles.root, {backgroundColor: colors.gray50}]}>
      <View style={[styles.flex, {backgroundColor: colors.gray50}]}>
        <CHeader
          total={'Арга хэмжээ'}
          rightIcon={<Filter_lines />}
          onPressRightIcon={handlePressRightIcon}
        />
        {event ? (
          renderBody
        ) : (
          <CEmpty
            text={'Одоогоор арга хэмжээ\nтөлөвлөгдөөгүй байна'}
            icon={<Frame01 />}
          />
        )}
      </View>

      {/* {renderNotificationList} */}
      {/* <CEmpty /> */}
      <EventSheet SheetRef={actionSheetRef} item={state} />
    </CSafeAreaView>
  );
};

export default EventAll;

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
});
