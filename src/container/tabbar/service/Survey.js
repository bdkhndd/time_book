// Library Imports
import {FlatList, RefreshControl} from 'react-native';
import React, {useContext, useRef, useState} from 'react';

// Redux
import {styles} from '../../../themes';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import {useSelector} from 'react-redux';
import SurveyBox from '../../../components/services/survey-box';
import Spacer from '../../../common/spacer';
import {useGetServicesSurvey} from '../../../api/services/service';
import CEmpty from '../../../components/common/CEmpty';
import {EmptySurvey} from '../../../assets/svgs';
import {StackNav} from '../../../navigation/NavigationKeys';
import {AuthContext} from '../../../context/AuthContext/authContext';
import {SurveySheet} from '../../../components/models/CModalsSheet';

export default function Survey({navigation}) {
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
  console.log(survey);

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

  // render survey list items
  const renderSurvey = ({item}) => {
    return (
      <SurveyBox
        survey={item}
        onPress={handlePressSurveyGroup}
        onPressGetVote={handlePressSurveyGroup}
        onPressVoted={handlePressSurveyGroup}
      />
    );
  };

  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Санал асуулга'} />
      {!surveyEmpty ? (
        !surveyError ? (
          <FlatList
            data={survey}
            style={[styles.ph16, {backgroundColor: colors.gray50}]}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderSurvey}
            ListHeaderComponent={<Spacer height={16} />}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          />
        ) : (
          <CEmpty
            icon={<EmptySurvey />}
            text={'Одоогоор идэвхтэй санал асуулга байхгүй'}
          />
        )
      ) : (
        <CEmpty
          icon={<EmptySurvey />}
          text={'Одоогоор идэвхтэй санал асуулга байхгүй'}
        />
      )}

      <SurveySheet SheetRef={actionSheetRef} />
    </CSafeAreaView>
  );
}
