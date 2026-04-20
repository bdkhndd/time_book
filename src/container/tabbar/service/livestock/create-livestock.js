// Library Imports
import {FlatList, RefreshControl, StyleSheet, View} from 'react-native';
import React, {useRef, useState} from 'react';

// Redux
import {useSelector} from 'react-redux';
import {useGetServicesSurvey} from '../../../../api/services/service';
import {moderateScale} from '../../../../common/constants';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import {CHeader} from '../../../../components/common/CHeader';
import {livestock_type} from '../../../../common/test';
import {styles} from '../../../../themes';
import {SurveySheet} from '../../../../components/models/CModalsSheet';
import CreateLiveStockComponent from '../../../../components/services/livestock/create-livestock';
import CText from '../../../../components/common/CText';
import Spacer from '../../../../common/spacer';
import CustomButton from '../../../../components/common/CustomButton';
import {StackNav} from '../../../../navigation/NavigationKeys';

export default function CreateLiveStock({navigation}) {
  const actionSheetRef = useRef(null);
  const colors = useSelector(state => state.theme.theme);
  const [refreshing, setRefreshing] = useState(false);
  const [select, setselect] = useState(null);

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
  const handlePressList = index => {
    if (select === index) {
      setselect(null); // дахиж дарвал uncheck
    } else {
      setselect(index); // check
    }
  };

  const handlePressContinue = () => {
    navigation.navigate(StackNav.SelectBreed);
  };

  // render survey list items
  const renderList = ({item, index}) => {
    return (
      <CreateLiveStockComponent
        index={index}
        data={item}
        onPress={handlePressList}
        isSelect={select}
      />
    );
  };

  const ItemSeparator = () => <View style={{height: moderateScale(12)}} />;

  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Мал бүртгэх'} />
      <FlatList
        data={livestock_type}
        style={[localStyles.container, {backgroundColor: colors.white}]}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderList}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={
          <>
            <CText fontWeight={'400'} lineHeight={20} type={'r14'}>
              Малын төрөл сонгох
            </CText>
            <Spacer height={8} />
          </>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      <View
        style={[
          localStyles.buttonOut,
          {
            borderColor: colors.gray100,
          },
        ]}>
        <CustomButton
          isDisable={select == null ? true : false}
          backgroundColor={select == null ? colors.gray100 : colors.primary700}
          title={'Үргэлжлүүлэх'}
          textColor={select == null ? colors.gray200 : colors.white}
          type={'s16'}
          containerStyle={[localStyles.buttonContainerStyle]}
          onPressButton={handlePressContinue}
        />
      </View>

      <SurveySheet SheetRef={actionSheetRef} />
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  buttonContainerStyle: {
    height: moderateScale(48),
  },

  buttonOut: {
    ...styles.p16,
    borderTopWidth: 1,
  },
  container: {
    ...styles.ph16,
    ...styles.pt12,
  },
});
