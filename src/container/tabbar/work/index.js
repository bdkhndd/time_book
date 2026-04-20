import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
  RefreshControl,
} from 'react-native';
import React, {useState} from 'react';
import {useSelector} from 'react-redux';
import {TabView} from 'react-native-tab-view';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import {deviceWidth, moderateScale} from '../../../common/constants';
import {commonColor, styles} from '../../../themes';
import CText from '../../../components/common/CText';
import WorkCard from '../../../components/card/work-card';
import {useGetWorkSpace} from '../../../api/bazaar/work';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../../navigation/NavigationKeys';

export default function WorkScreen({navigation, route}) {
  const course_data = route?.params?.course;
  const colors = useSelector(state => state.theme.theme);
  const [index, setIndex] = useState(0);

  const [routes] = useState([
    {key: 'first', title: 'Ажил олгогч'},
    {key: 'second', title: 'Ажил хайгч'},
  ]);

  const renderScene = ({route}) => {
    switch (route.key) {
      case 'first':
        return <FirstRoute />;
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
      <CHeader total={'Ажлын зар'} />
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

const FirstRoute = () => {
  const colors = useSelector(state => state.theme.theme);
  const navigation = useNavigation();
  const {work, workError, workLoading, workFetcher} = useGetWorkSpace();
  const [refreshing, setRefreshing] = useState(false);

  const handlePressCard = item => {
    navigation.navigate(StackNav.WorkDetail, item);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await workFetcher();
    } catch (error) {
      setRefreshing(false);
      return error;
    } finally {
      setRefreshing(false);
    }
  };

  const renderWorkCard = ({item, index}) => {
    return <WorkCard data={item} onPressCard={() => handlePressCard(item)} />;
  };
  const ItemSeparator = () => <View style={localStyles.separator} />;
  const renderScreen = (
    <FlatList
      style={[localStyles.firstStyle]}
      showsVerticalScrollIndicator={false}
      data={work}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderWorkCard}
      contentContainerStyle={[styles.p16]}
      ItemSeparatorComponent={ItemSeparator}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
  return (
    <View style={{flex: 1, backgroundColor: colors.gray50}}>
      {!workError && workLoading == false && renderScreen}
    </View>
  );
};

const SecondRoute = ({course}) => {
  return (
    <View style={{flex: 1}}>
      <FlatList
        style={[localStyles.firstStyle, {backgroundColor: commonColor.gray50}]}
        // ListHeaderComponent={<LessonDetailSecond data={course} />}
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
  separator: {
    height: moderateScale(8),
  },
});
