// Library Imports
import {
  Dimensions,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {SceneMap, TabView} from 'react-native-tab-view';
import {useSelector} from 'react-redux';

// components
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import {moderateScale} from '../../../common/constants';
import {commonColor, styles} from '../../../themes';
import CText from '../../../components/common/CText';
import CourseTab from '../../../components/course/courseTab';
import MyLesson from '../../../components/course/my-lesson';

export default function CourseList({navigation}) {
  const [index, setIndex] = useState(0);
  const colors = useSelector(state => state.theme.theme);

  const [routes] = useState([
    {key: 'first', title: 'Сургалтууд'},
    {key: 'second', title: 'Миний авсан'},
  ]);

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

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
    <CSafeAreaView style={[{backgroundColor: colors.gray50}]}>
      <CHeader total={'Сургалт'} />
      <TabView
        navigationState={{index, routes}}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{width: Dimensions.get('window').width}}
        renderTabBar={renderTabBar}
      />
    </CSafeAreaView>
  );
}

const FirstRoute = () => (
  <View style={{flex: 1, backgroundColor: commonColor.gray50}}>
    <FlatList
      style={[localStyles.firstStyle]}
      ListHeaderComponent={<CourseTab />}
      showsVerticalScrollIndicator={false}
    />
  </View>
);

const SecondRoute = () => (
  <View style={{flex: 1}}>
    <FlatList
      style={[localStyles.firstStyle, {backgroundColor: commonColor.gray50}]}
      ListHeaderComponent={<MyLesson />}
      showsVerticalScrollIndicator={false}
    />
  </View>
);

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
