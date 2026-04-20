// Library Imports
import {FlatList, RefreshControl, View} from 'react-native';
import React, {useContext, useRef, useState} from 'react';

// Redux
import {styles} from '../../../themes';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import {useSelector} from 'react-redux';
import Spacer from '../../../common/spacer';
import {useGetServicesSurvey, useGetSos} from '../../../api/services/service';
import {StackNav} from '../../../navigation/NavigationKeys';
import {AuthContext} from '../../../context/AuthContext/authContext';
import {SurveySheet} from '../../../components/models/CModalsSheet';
import {sos_data} from '../../../common/test';
import RowSosItem from '../../../components/services/sos/row-item';
import {moderateScale} from '../../../common/constants';

export default function Sos({navigation}) {
  const {state} = useContext(AuthContext);
  const colors = useSelector(state => state.theme.theme);
  const actionSheetRef = useRef(null);
  const [refreshing, setRefreshing] = useState(false);

  //rest api check token and without_token
  const {
    survey,
    surveyLoading,
    surveyError,
    surveyPagination,
    surveyEmpty,
    surveyFetcher,
  } = useGetServicesSurvey();

  const {sos, sosError, sosLoading, sosFetcher} = useGetSos();
  console.log(sos);
  console.log(sos);
  console.log(sos);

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
  const handlePressSurveyGroup = survey => {
    if (state?.userToken) {
      navigation.navigate(StackNav.Vote, {survey});
    } else {
      actionSheetRef.current?.show();
    }
  };

  const handleLongPress = item => {
    console.log(item);
    console.log('long Presss log');
  };

  // render survey list items
  const renderSos = ({item, index}) => {
    return (
      <RowSosItem
        data={item}
        index={index}
        longPress={() => handleLongPress(item)}
      />
    );
  };

  const ItemSeparator = () => <View style={{height: moderateScale(12)}} />;

  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'SOS'} />

      <FlatList
        data={sos_data}
        style={[styles.ph16, {backgroundColor: colors.gray50}]}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderSos}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={<Spacer height={16} />}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      <SurveySheet SheetRef={actionSheetRef} />
    </CSafeAreaView>
  );
}
