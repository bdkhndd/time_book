// Library import
import React, {useState} from 'react';
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import ActionSheet from 'react-native-actions-sheet';

// Local import
import {styles} from '../../themes';
import CText from '../common/CText';
import {CButtonCommon} from '../common/CButton';
import CDivider from '../common/CDivider';
import {
  Check,
  ChevronLeft,
  Edit,
  Edit_icon,
  Edit_line,
  Refresh_dark,
  TrainingIcon,
  Trash,
  XClosegray,
} from '../../assets/svgs';
import RNCalendar from '../common/RNCalendar';
import Spacer from '../../common/spacer';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';
import {useGetServicesWeather} from '../../api/services/service';
import {deviceHeight} from '../../common/constants';

export function EventSheet(props) {
  const {SheetRef, item} = props;
  const colors = useSelector(state => state.theme.theme);

  const onPressCancel = () => SheetRef?.current?.hide();

  const onPressYes = () => SheetRef?.current?.hide();

  return (
    <ActionSheet
      ref={SheetRef}
      gestureEnabled={true}
      indicatorStyle={{
        backgroundColor: colors.dark ? colors.dark3 : colors.gray100,
        ...styles.actionSheetIndicator,
      }}
      containerStyle={[
        localStyles.actionSheetContainer,
        {backgroundColor: colors.white},
      ]}>
      <View style={[localStyles.headerTextContainerStyle]}>
        <CText
          fontWeight={'600'}
          lineHeight={24}
          color={colors.gray950}
          type={'s16'}
          align={'center'}>
          Арга хэмжээг шүүх
        </CText>
        <XClosegray width={20} height={20} />
      </View>
      <RNCalendar />
      <Spacer height={16} />
      <CDivider style={styles.mv5} />
      <View style={localStyles.btnContainer}>
        <CButtonCommon
          lineHeight={20}
          fontWeight={'600'}
          type={'s14'}
          width={'47%'}
          height={44}
          title={'Цэвэрлэх'}
        />
        <CButtonCommon
          lineHeight={20}
          fontWeight={'600'}
          type={'s14'}
          width={'47%'}
          height={44}
          title={'Шүүх'}
          bgColor={colors.primary700}
        />
      </View>
    </ActionSheet>
  );
}

export function SurveySheet({SheetRef}) {
  const navigation = useNavigation();
  const colors = useSelector(state => state.theme.theme);

  const onPressCancel = () => SheetRef?.current?.hide();

  const onPress = () => {
    SheetRef?.current?.hide();
    navigation.navigate(StackNav.Auth);
  };
  return (
    <ActionSheet
      ref={SheetRef}
      gestureEnabled={true}
      indicatorStyle={{
        backgroundColor: colors.dark ? colors.dark3 : colors.gray100,
        ...styles.actionSheetIndicator,
      }}
      containerStyle={[
        localStyles.actionSheetContainer,
        {backgroundColor: colors.white},
      ]}>
      <View style={[styles.p16]}>
        <View style={[localStyles.surveyBodyStyles]}>
          <CText
            fontWeight={'600'}
            lineHeight={24}
            color={colors.gray950}
            type={'s16'}>
            Санал асуулга
          </CText>
          <TouchableOpacity
            onPress={onPressCancel}
            style={[localStyles.xButtonStyle]}>
            <XClosegray width={20} height={20} />
          </TouchableOpacity>
        </View>
        <CDivider />
        <Spacer height={24} />
        <View style={[styles.ph24]}>
          <CText
            fontWeight={'400'}
            lineHeight={20}
            color={colors.gray700}
            type={'r14'}
            align={'center'}>
            Та аппликейнд нэвтрэн орсон тохиолдолд санал өгөх боломжтой.
          </CText>
        </View>
        <Spacer height={32} />
        <CButtonCommon
          lineHeight={24}
          fontWeight={'600'}
          type={'s16'}
          height={48}
          title={'Нэвтрэх'}
          bgColor={colors.primary700}
          onPress={onPress}
        />
        <Spacer height={42} />
      </View>
    </ActionSheet>
  );
}

export function AimagSheet({SheetRef, selectLocationTo}) {
  const navigation = useNavigation();
  const colors = useSelector(state => state.theme.theme);

  const [select, setSelect] = useState();
  const [index, setIndex] = useState(0);
  const [sum_data, setSums] = useState();
  const [aimag_name, setAimag] = useState();
  const {aimag, aimagLoading, aimagError, aimagFetcher} =
    useGetServicesWeather();

  const onPressCancel = () => SheetRef?.current?.hide();

  const onPress = () => {
    setIndex(0);
    setSelect();
  };
  const handlePressBack = () => {
    setIndex(0);
  };

  const handlePressAimg = item => {
    setSums(item?.Sums);
    setSelect(item?.id);
    setAimag(item?.aimag_name);
    setIndex(1);
  };
  const handlePressSum = item => {
    SheetRef?.current?.hide();
    setIndex(0);
    selectLocationTo(item, aimag_name);
  };

  const renderAimagList = ({item, index}) => {
    const {aimag_name, id} = item;
    return (
      <TouchableOpacity
        onPress={() => handlePressAimg(item)}
        style={[
          styles.pv12,
          styles.rowSpaceBetween,
          {borderBottomWidth: 1, borderColor: colors.gray100},
        ]}>
        <CText
          color={select == id ? colors.primary700 : colors.gray900}
          lineHeight={20}
          type={'m14'}>
          {aimag_name}
        </CText>
        {select == id && <Check />}
      </TouchableOpacity>
    );
  };
  const renderSumsList = ({item, index}) => {
    const {sum_name, id} = item;
    return (
      <TouchableOpacity
        onPress={() => handlePressSum(item)}
        style={[
          styles.pv12,
          styles.rowSpaceBetween,
          {borderBottomWidth: 1, borderColor: colors.gray100},
        ]}>
        <CText
          color={select == id ? colors.primary700 : colors.gray900}
          lineHeight={20}
          type={'m14'}>
          {sum_name}
        </CText>
        {select == id && <Check />}
      </TouchableOpacity>
    );
  };
  const renderAimag = aimag => {
    return (
      <View>
        <FlatList
          data={aimag}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={renderAimagList}
          style={{maxHeight: deviceHeight / 2}}
        />
      </View>
    );
  };
  const renderSums = sums => {
    return (
      <FlatList
        data={sums}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={renderSumsList}
        style={{maxHeight: deviceHeight / 2}}
      />
    );
  };

  return (
    <ActionSheet
      ref={SheetRef}
      gestureEnabled={true}
      indicatorStyle={{
        backgroundColor: colors.dark ? colors.dark3 : colors.gray100,
        ...styles.actionSheetIndicator,
      }}
      containerStyle={[
        localStyles.actionSheetContainerAiamg,
        {backgroundColor: colors.white},
      ]}>
      <View style={[styles.p16]}>
        <View style={[localStyles.surveyBodyStyles]}>
          <View style={[index != 0 && styles.rowSpaceBetween]}>
            {index != 0 && (
              <TouchableOpacity
                style={[{width: 40, height: 40}, styles.center, styles.mr8]}
                onPress={handlePressBack}>
                <ChevronLeft />
              </TouchableOpacity>
            )}
            <View>
              <CText
                fontWeight={'600'}
                lineHeight={24}
                color={colors.gray950}
                type={'s16'}>
                Байршил сонгох
              </CText>
              <CText fontWeight={'400'} color={colors.gray400} type={'r12'}>
                {index == 0 ? 'Аймаг, нийслэл' : 'Сум, дүүрэг'}
              </CText>
            </View>
          </View>
          <TouchableOpacity
            onPress={onPressCancel}
            style={[localStyles.xButtonStyle]}>
            <XClosegray width={20} height={20} />
          </TouchableOpacity>
        </View>
        <CDivider />
        <Spacer height={12} />
        {index == 0 ? renderAimag(aimag) : renderSums(sum_data)}
        <Spacer height={16} />
        <CButtonCommon
          lineHeight={24}
          fontWeight={'600'}
          type={'s16'}
          height={48}
          title={'Цэвэрлэх'}
          onPress={onPress}
          frontIcon={<Refresh_dark />}
          style={styles.pl8}
        />
        <Spacer height={42} />
      </View>
    </ActionSheet>
  );
}

export function NewsSheet({SheetRef, item, onDates}) {
  const colors = useSelector(state => state.theme.theme);
  const [clear, setClear] = useState(false);
  const [date, setDate] = useState();

  const getClear = () => {
    setClear(prevClear => !prevClear);
  };

  const getFilter = () => {
    SheetRef?.current?.hide();
    onDates(date);
  };
  return (
    <ActionSheet
      ref={SheetRef}
      gestureEnabled={true}
      indicatorStyle={{
        backgroundColor: colors.dark ? colors.dark3 : colors.gray100,
        ...styles.actionSheetIndicator,
      }}
      containerStyle={[
        localStyles.actionSheetContainer,
        {backgroundColor: colors.white},
      ]}>
      <View style={[localStyles.headerTextContainerStyle]}>
        <CText
          fontWeight={'600'}
          lineHeight={24}
          color={colors.gray950}
          type={'s16'}
          align={'center'}>
          Огноогоор шүүх
        </CText>
        <XClosegray width={20} height={20} />
      </View>
      <RNCalendar onDates={setDate} clearData={clear} />
      <Spacer height={16} />
      <CDivider style={styles.mv5} />
      <View style={localStyles.btnContainer}>
        <CButtonCommon
          onPress={getClear}
          lineHeight={20}
          fontWeight={'600'}
          type={'s14'}
          width={'47%'}
          height={44}
          title={'Цэвэрлэх'}
        />
        <CButtonCommon
          onPress={getFilter}
          lineHeight={20}
          fontWeight={'600'}
          type={'s14'}
          width={'47%'}
          height={44}
          title={'Шүүх'}
          bgColor={colors.primary700}
        />
      </View>
    </ActionSheet>
  );
}

export function CommentActionSheet({SheetRef, onPressRemove, onPressEdit}) {
  const navigation = useNavigation();
  const colors = useSelector(state => state.theme.theme);

  const onPressCancel = () => SheetRef?.current?.hide();

  // const onPressEdit = () => {
  //   SheetRef?.current?.hide();
  // };
  return (
    <ActionSheet
      ref={SheetRef}
      gestureEnabled={true}
      indicatorStyle={{
        backgroundColor: colors.dark ? colors.dark3 : colors.gray100,
        ...styles.actionSheetIndicator,
      }}
      containerStyle={[
        localStyles.actionSheetContainer,
        {backgroundColor: colors.white},
      ]}>
      <View style={[styles.p16]}>
        <View style={[localStyles.surveyBodyStyles]}>
          <CText
            fontWeight={'600'}
            lineHeight={24}
            color={colors.gray950}
            type={'s16'}>
            Сэтгэгдэл
          </CText>
          <TouchableOpacity
            onPress={onPressCancel}
            style={[localStyles.xButtonStyle]}>
            <XClosegray width={20} height={20} />
          </TouchableOpacity>
        </View>
        <CDivider />
        <Spacer height={16} />
        <View style={[]}>
          <TouchableOpacity
            onPress={onPressEdit}
            style={[styles.rowStart, styles.p4]}>
            <View style={[styles.pr12]}>
              <Edit_icon />
            </View>
            <CText
              fontWeight={'600'}
              lineHeight={24}
              color={colors.gray900}
              type={'s16'}>
              Сэтгэгдэл засах
            </CText>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onPressRemove}
            style={[styles.rowStart, styles.p4]}>
            <View style={[styles.pr12]}>
              <Trash />
            </View>
            <CText
              fontWeight={'600'}
              lineHeight={24}
              color={colors.red500}
              type={'s16'}>
              Сэтгэгдэл устгах
            </CText>
          </TouchableOpacity>
        </View>
        <View></View>
        <Spacer height={42} />
      </View>
    </ActionSheet>
  );
}

export function LinkActionSheet({SheetRef, item, link}) {
  console.log(link);
  const {value_str1} = link;
  const colors = useSelector(state => state.theme.theme);

  const onHide = () => {
    SheetRef?.current?.hide();
  };
  return (
    <ActionSheet
      ref={SheetRef}
      gestureEnabled={true}
      indicatorStyle={{
        backgroundColor: colors.dark ? colors.dark3 : colors.gray100,
        ...styles.actionSheetIndicator,
      }}
      containerStyle={[
        localStyles.actionSheetContainer,
        {backgroundColor: colors.white},
      ]}>
      <View style={[styles.p16]}>
        <CText
          fontWeight={'400'}
          color={colors.gray400}
          type={'r12'}
          align={'center'}>
          Шүтэн барилдлага
        </CText>
        <CText
          fontWeight={'600'}
          lineHeight={24}
          color={colors.gray950}
          type={'s16'}
          align={'center'}>
          Хуран үйлдэхүй
        </CText>
        <CDivider style={styles.mv5} />
      </View>
      <View style={styles.ph40}>
        <CText
          fontWeight={'400'}
          lineHeight={20}
          color={colors.gray700}
          type={'r14'}
          align={'center'}>
          {value_str1}
        </CText>
      </View>
      <View style={localStyles.btnContainer}>
        <CButtonCommon
          onPress={onHide}
          lineHeight={20}
          fontWeight={'600'}
          type={'s14'}
          width={'100%'}
          height={44}
          title={'Хаах'}
        />
      </View>
    </ActionSheet>
  );
}
const localStyles = StyleSheet.create({
  actionSheetContainer: {
    borderTopLeftRadius: 24, // Customize the top-left radius
    borderTopRightRadius: 24, // Customize the top-right radius
    overflow: 'hidden',
  },

  headerTextContainerStyle: {
    ...styles.rowSpaceBetween,
    ...styles.p16,
  },
  btnContainer: {
    ...styles.rowSpaceBetween,
    ...styles.p16,
    ...styles.pb50,
  },
  skipBtnContainer: {
    width: '45%',
  },

  /// styles surveysheet
  surveyBodyStyles: {
    ...styles.rowSpaceBetween,
  },
  xButtonStyle: {
    ...styles.center,
    width: 40,
    height: 40,
  },

  //styles aimag sheet
  actionSheetContainerAiamg: {
    borderTopLeftRadius: 24, // Customize the top-left radius
    borderTopRightRadius: 24, // Customize the top-right radius
    overflow: 'hidden',
  },
});
