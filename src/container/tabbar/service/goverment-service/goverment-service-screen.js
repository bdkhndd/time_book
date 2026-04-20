// Library Imports
import {FlatList, RefreshControl, StyleSheet, View} from 'react-native';
import React, {useContext, useRef, useState} from 'react';

// Redux
import {useSelector} from 'react-redux';
import {useGetServicesSurvey} from '../../../../api/services/service';
import {StackNav} from '../../../../navigation/NavigationKeys';
import {moderateScale} from '../../../../common/constants';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {CHeader} from '../../../../components/common/CHeader';
import {sos_data} from '../../../../common/test';
import {styles} from '../../../../themes';
import {SurveySheet} from '../../../../components/models/CModalsSheet';
import {AuthContext} from '../../../../context/AuthContext/authContext';
import GovermentSecondList from '../../../../components/services/goverment/goverment-second-List';

export default function GovermentServiceScreen({navigation}) {
  const actionSheetRef = useRef(null);
  const {state} = useContext(AuthContext);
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
  const handlePressDetail = () => {
    navigation.navigate(StackNav.GovermentDetail);
  };

  // render survey list items
  const renderList = ({item, index}) => {
    return <GovermentSecondList index={index} onPress={handlePressDetail} />;
  };

  const ItemSeparator = () => <View style={{height: moderateScale(12)}} />;

  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Төрийн үйлчилгээ'} />

      <FlatList
        data={sos_data}
        style={[localStyles.container, {backgroundColor: colors.gray50}]}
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
