import {FlatList, RefreshControl, View} from 'react-native';
import React, {useState} from 'react';
import {useSelector} from 'react-redux';
import {styles} from '../../../../themes';
import Spacer from '../../../../common/spacer';
import CEmpty from '../../../../components/common/CEmpty';
import {moderateScale} from '../../../../common/constants';
import {CHeader} from '../../../../components/common/CHeader';
import {AddTablet, Filter_lines} from '../../../../assets/svgs';
import {StackNav} from '../../../../navigation/NavigationKeys';
import {useGetComplaint} from '../../../../api/services/service';
import CustomButton from '../../../../components/common/CustomButton';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import ListComplainComponent from '../../../../components/services/complaint/complaint-list';

export default function ComplaintList({navigation}) {
  const colors = useSelector(state => state.theme.theme);
  const {
    complaint,
    complaintLoading,
    complaintFetcher,
    complaintError,
    complaintEmpty,
  } = useGetComplaint();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await complaintFetcher();
    } catch (error) {
      setRefreshing(false);
      return error;
    } finally {
      setRefreshing(false);
    }
  };
  // route
  const handlePressCreateTour = () => {
    // navigation.navigate(StackNav.ComplaintDetail);
  };

  // filter actions sheet enable and disable
  const handlePressTopHeader = () => {
    console.log('filter actions sheet enable and disable');
  };

  // press list item
  const handlePresslist = item => {
    navigation.navigate(StackNav.ComplaintDetail, item);
  };

  // items separates
  const ItemSeparator = () => <View style={{height: moderateScale(16)}} />;

  // render list
  const renderList = ({item, index}) => {
    return (
      <ListComplainComponent
        item={item}
        index={index}
        onpress={() => handlePresslist(item)}
      />
    );
  };

  // render header
  const renderheader = (
    <>
      <CustomButton
        backgroundColor={colors.primary700}
        title={'Өргөдөл, гомдол илгээх'}
        textColor={colors.white}
        type={'s16'}
        containerStyle={[
          {
            height: moderateScale(48),
          },
        ]}
        frontIcon={<AddTablet />}
        onPressButton={handlePressCreateTour}
      />
      <Spacer height={16} />
    </>
  );

  ///render main inside
  const mainrender = (
    <FlatList
      data={complaint}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderList}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={renderheader}
      contentContainerStyle={[styles.ph16, styles.pv12]}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
  // rendering main
  return (
    <CSafeAreaView>
      <CHeader
        total={'Өргөдөл, гомдол'}
        rightIcon={<Filter_lines />}
        onPressRightIcon={handlePressTopHeader}
      />
      <View style={[{backgroundColor: colors.gray50, flex: 1}]}>
        {complaint &&
        complaintLoading == false &&
        !complaintError &&
        !complaintEmpty ? (
          mainrender
        ) : (
          <CEmpty text={'Танд одоогоор Өргөдөл, гомдол\nирээгүй байна'} />
        )}
      </View>
    </CSafeAreaView>
  );
}
