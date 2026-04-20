// Library Imports
import {FlatList, RefreshControl, StyleSheet, View} from 'react-native';
import React, {useContext, useRef, useState} from 'react';

// Redux
import {styles} from '../../../../themes';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {CHeader} from '../../../../components/common/CHeader';
import {useSelector} from 'react-redux';
import Spacer from '../../../../common/spacer';
import {useGetServicesSurvey} from '../../../../api/services/service';
import {StackNav} from '../../../../navigation/NavigationKeys';
import {AuthContext} from '../../../../context/AuthContext/authContext';
import {SurveySheet} from '../../../../components/models/CModalsSheet';
import {sos_data} from '../../../../common/test';
import {moderateScale} from '../../../../common/constants';
import CustomButton from '../../../../components/common/CustomButton';
import TourList from '../../../../components/services/tour/tour-list';
import {AddTablet} from '../../../../assets/svgs';

export default function Tour({navigation}) {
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
  const handlePressCreateTour = () => {
    if (state?.userToken) {
      navigation.navigate(StackNav.CreateTour);
    }
  };

  // navigation to survey detail questions
  const handlePressTour = () => {
    navigation.navigate(StackNav.TourDetail);
  };

  // render survey list items
  const renderList = ({item, index}) => {
    return <TourList onPress={handlePressTour} />;
  };

  const ItemSeparator = () => <View style={{height: moderateScale(12)}} />;

  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Аялал жуулчлал'} />

      <FlatList
        data={sos_data}
        style={[styles.ph16, {backgroundColor: colors.gray50}]}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderList}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={
          <>
            <Spacer height={24} />
            <CustomButton
              backgroundColor={colors.primary700}
              title={'Үйлчилгээ нэмэх'}
              textColor={colors.white}
              type={'s16'}
              containerStyle={[localStyles.buttonContainerStyle]}
              frontIcon={<AddTablet />}
              onPressButton={handlePressCreateTour}
            />
            <Spacer height={24} />
          </>
        }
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
});
