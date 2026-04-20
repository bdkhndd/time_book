// Library Imports
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';

// Redux
import {styles} from '../../../themes';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import {useSelector} from 'react-redux';
import SurveyBox from '../../../components/services/survey-box';
import CText from '../../../components/common/CText';
import {
  CheckCircleWhite,
  Modal_succes,
  PlaceHolder,
} from '../../../assets/svgs';
import {moderateScale} from '../../../common/constants';
import Spacer from '../../../common/spacer';
import CButton, {CButtonCommon} from '../../../components/common/CButton';
import {axiosUserWith, endpoints} from '../../../utils/axios';
import SuccessModal from '../../../components/models/SuccessModal';
import {useGetServicesVoteDetail} from '../../../api/services/service';

export default function Vote({navigation, route}) {
  const colors = useSelector(state => state.theme.theme);
  const {id} = route?.params?.survey;
  const [selectedOptions, setSelectedOptions] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  // rest api
  const {
    surveyDetail,
    surveyDetailLoading,
    surveyDetailError,
    surveyDetailFetcher,
  } = useGetServicesVoteDetail(id);

  // toggle select answers
  const toggleSelection = (surveyId, id, answer) => {
    setSelectedOptions(prev => ({
      ...prev,
      [surveyId]: {answer_id: id, answer}, // Store both answer ID & text
    }));
  };

  // formated data to rest
  const formattedResponse = Object.entries(selectedOptions).map(
    ([surveyId, {answer_id, answer}]) => ({
      survey_answer_id: Number(answer_id), // Ensure it's a number
      response: [answer], // API expects an array with answer text
    }),
  );

  // is select answered hook
  useEffect(() => {
    if (surveyDetailLoading == false && surveyDetail?.surveys) {
      const defaultSelections = {};
      surveyDetail?.surveys?.forEach(survey => {
        survey?.answers?.forEach(answer => {
          if (answer?.answer_responses?.length > 0) {
            defaultSelections[survey.id] = {
              answer_id: answer?.id,
              answer: answer?.answer,
            };
          }
        });
      });

      setSelectedOptions(defaultSelections);
    }
  }, [surveyDetail]);

  // create survey response api
  const createSurveyResponse = async () => {
    const URL = endpoints.survey_group.create_survey(id);
    if (formattedResponse.length > 0) {
      try {
        await axiosUserWith.post(URL, formattedResponse);
        // await surveyDetailFetcher();
        setModalVisible(true);
      } catch (error) {
        return error;
      }
    }
  };

  // close success modal
  const onPressModalClose = () => {
    setModalVisible(false);
  };

  // render answer on display
  const renderAnswer = ({item, index}) => {
    const {survey_id, answer, id} = item;

    return (
      <TouchableOpacity
        onPress={() => toggleSelection(survey_id, id, answer)}
        style={[
          localStyles.answer,
          {
            borderColor: colors.gray100,

            backgroundColor:
              selectedOptions[survey_id]?.answer_id == id
                ? colors.primary700
                : colors.white,
          },
        ]}>
        <View style={[styles.rowStart, styles.ph12, styles.pv8]}>
          {selectedOptions[survey_id]?.answer_id == id ? (
            <CheckCircleWhite />
          ) : (
            <PlaceHolder />
          )}
          <CText
            lineHeight={20}
            type={'m14'}
            color={
              selectedOptions[survey_id]?.answer_id == id
                ? colors.white
                : colors.gray700
            }
            style={[styles.pl8]}>
            {item?.answer}
          </CText>
        </View>
      </TouchableOpacity>
    );
  };
  const renderSurveys = ({item, index}) => {
    const {name, answers} = item;

    return (
      <View
        style={[
          localStyles.container,
          {
            backgroundColor: colors.white,
          },
        ]}>
        <CText
          fontWeight={'600'}
          lineHeight={20}
          type={'s14'}
          color={colors.gray950}>
          {index + 1}. {name}
        </CText>

        <Spacer height={12} />
        <FlatList
          data={answers}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderAnswer}
        />
      </View>
    );
  };

  // list header
  const listHeader = <SurveyBox survey={surveyDetail} type={true} />;

  //list footer
  const listFooter = (
    <View
      style={[
        localStyles.footerContainerStyle,
        {
          backgroundColor: colors.white,
        },
      ]}>
      <CButton
        onPress={() => createSurveyResponse()}
        title={'Санал өгөх'}
        type={'S14'}
        containerStyle={localStyles.button}
      />
      <Spacer height={8} />
      <CButtonCommon
        title={'Саналын үр дүнг харах'}
        type={'S14'}
        lineHeight={20}
        containerStyle={localStyles.button}
      />
    </View>
  );

  // render main
  return (
    <CSafeAreaView>
      <CHeader total={'Санал асуулга'} />
      {surveyDetail && !surveyDetailError && surveyDetailLoading == false && (
        <FlatList
          data={surveyDetail?.surveys}
          style={[{backgroundColor: colors.gray50}]}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderSurveys}
          ListHeaderComponent={<>{listHeader}</>}
          ListFooterComponent={<>{listFooter}</>}
        />
      )}

      <SuccessModal
        visible={modalVisible}
        onPressModalClose={onPressModalClose}
        headerTitle={'Амжилттай'}
        subTitle={'Таны саналыг хүлээн авлаа'}
        btnText2={'Үр дүн харах'}
        itemImage={<Modal_succes style={styles.selfCenter} />}
        onPressBtn2={onPressModalClose}
      />
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
    ...styles.p16,
    ...styles.mb4,
  },

  answer: {
    borderWidth: moderateScale(1),
    borderRadius: moderateScale(9999),
    ...styles.mb8,
  },
  footerContainerStyle: {
    ...styles.flex,
    ...styles.p16,
  },

  button: {
    height: 44,
  },
});
