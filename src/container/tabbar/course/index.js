import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {useSelector} from 'react-redux';
import {commonColor, styles} from '../../../themes';
import CText from '../../../components/common/CText';
import {CHeader} from '../../../components/common/CHeader';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {deviceWidth, moderateScale} from '../../../common/constants';
import {TabView} from 'react-native-tab-view';
import CourseDetailFirst from '../../../components/course/course-detail-first';
import CustomButton from '../../../components/common/CustomButton';
import LessonDetailSecond from '../../../components/course/lessons-detail';

export default function CourseDetail({navigation, route}) {
  const course_data = route?.params?.course;
  const colors = useSelector(state => state.theme.theme);
  const [index, setIndex] = useState(0);

  const [routes] = useState([
    {key: 'first', title: 'Сургалтын тухай'},
    {key: 'second', title: 'Хичээлүүд'},
  ]);

  const renderScene = ({route}) => {
    switch (route.key) {
      case 'first':
        return <FirstRoute course={course_data} />;
      case 'second':
        return <SecondRoute course={course_data} />;
      default:
        return null;
    }
  };

  const renderTabBar = props => {
    return (
      <View style={[localStyles.tabBar, {backgroundColor: colors.gray100}]}>
        {props.navigationState.routes.map((route, i) => {
          const isSelected = index === i;
          return (
            <>
              <TouchableOpacity
                key={i}
                style={[
                  localStyles.tabItem,
                  isSelected && localStyles.selectedTab,
                ]}
                onPress={() => setIndex(i)}>
                <CText
                  type={'m12'}
                  color={isSelected ? colors.gray950 : colors.gray500}>
                  {route.title}
                </CText>
              </TouchableOpacity>
            </>
          );
        })}
      </View>
    );
  };

  return (
    <CSafeAreaView style={[localStyles.root, {backgroundColor: colors.gray50}]}>
      <CHeader total={'Дэлгэрэнгүй'} />
      <TabView
        navigationState={{index, routes}}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{width: deviceWidth}}
        renderTabBar={renderTabBar}
      />
    </CSafeAreaView>
  );
}

const FirstRoute = ({course}) => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <View style={{flex: 1, backgroundColor: colors.gray50}}>
      <FlatList
        style={[localStyles.firstStyle]}
        ListHeaderComponent={<CourseDetailFirst data={course} />}
        showsVerticalScrollIndicator={false}
      />

      <View
        style={[
          styles.p16,
          {borderTopWidth: moderateScale(1), borderColor: colors.gray100},
        ]}>
        <CustomButton
          title={'Худалдаж авах - 24’000₮'}
          backgroundColor={colors.primary700}
          textColor={colors.white}
        />
      </View>
    </View>
  );
};

const SecondRoute = ({course}) => {
  return (
    <View style={{flex: 1}}>
      <FlatList
        style={[localStyles.firstStyle, {backgroundColor: commonColor.gray50}]}
        ListHeaderComponent={<LessonDetailSecond data={course} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
  tabBar: {
    flexDirection: 'row',
    borderRadius: moderateScale(8),
    ...styles.m16,
    overflow: 'hidden',
  },
  tabItem: {
    ...styles.flexCenter,
    ...styles.pv8,
    margin: 2,
  },
  selectedTab: {
    backgroundColor: '#fff', // White background for the selected tab
    borderRadius: 8,
  },
  firstStyle: {
    ...styles.flex,
  },
});
