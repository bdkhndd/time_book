// Library Imports
import {FlatList, RefreshControl, StyleSheet, View} from 'react-native';
import React, {useRef, useState} from 'react';

// Redux
import {useSelector} from 'react-redux';
import {useGetServicesSurvey} from '../../../../api/services/service';
import {StackNav} from '../../../../navigation/NavigationKeys';
import {moderateScale} from '../../../../common/constants';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {CHeader} from '../../../../components/common/CHeader';
import {forest_data, livestock_data} from '../../../../common/test';
import {styles} from '../../../../themes';
import {SurveySheet} from '../../../../components/models/CModalsSheet';
import ForestManagementList from '../../../../components/services/forest/forest-management-list';

export default function EcologyChild({navigation}) {
  const actionSheetRef = useRef(null);
  const colors = useSelector(state => state.theme.theme);
  const [refreshing, setRefreshing] = useState(false);

  //rest api check token and without_token
  const {surveyFetcher} = useGetServicesSurvey();

  // scroll down refresh datas
  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await surveyFetcher();
    } catch (error) {
      return error;
    } finally {
      setRefreshing(false);
    }
  };

  // navigation to survey detail questions
  const handlePressList = () => {
    // navigation.navigate(StackNav.CreateLiveStock);
  };

  // render survey list items
  const renderList = ({item, index}) => {
    return (
      <ForestManagementList
        index={index}
        data={item}
        onPress={handlePressList}
      />
    );
  };

  const ItemSeparator = () => <View style={{height: moderateScale(12)}} />;

  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Ойн өөрчлөлтийг бүртгэх'} />
      <FlatList
        data={forest_data}
        style={[localStyles.container, {backgroundColor: colors.white}]}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderList}
        ItemSeparatorComponent={ItemSeparator}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      <SurveySheet SheetRef={actionSheetRef} />
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  buttonContainerStyle: {
    height: moderateScale(48),
  },
  container: {
    ...styles.ph16,
    ...styles.pt12,
  },
});
