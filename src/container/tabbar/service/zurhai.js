// Library Imports
import {
  Dimensions,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';

// Redux
import {commonColor, styles} from '../../../themes';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import CText from '../../../components/common/CText';
import {SceneMap, TabView} from 'react-native-tab-view';
import {useSelector} from 'react-redux';
import {moderateScale} from '../../../common/constants';
import WeekSlider from '../../../components/services/week-slider';
import WestHoroscope from '../../../components/services/west-horoscope';
import EastHoroscope from '../../../components/services/east-horoscope';

export default function Zurhai({navigation}) {
  const [index, setIndex] = useState(0);
  const colors = useSelector(state => state.theme.theme);

  const [routes] = useState([
    {key: 'first', title: 'Цаг тооны бичиг'},
    {key: 'second', title: 'Өрнийн зурхай'},
    {key: 'third', title: 'Дорнын зурхай'},
  ]);

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
    third: ThirdRoute,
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
                  // Separator for other tabs
                ]}
                onPress={() => setIndex(i)}>
                <CText
                  type={'m12'}
                  color={isSelected ? colors.gray950 : colors.gray500}>
                  {route.title}
                </CText>
              </TouchableOpacity>
              {i !== 2 && index !== i ? (
                <View
                  style={[
                    {
                      height: moderateScale(16),
                      width: moderateScale(1),
                      backgroundColor: colors.gray200,
                    },
                    styles.selfCenter,
                  ]}
                />
              ) : null}
            </>
          );
        })}
      </View>
    );
  };

  return (
    <CSafeAreaView style={[{backgroundColor: commonColor.white}]}>
      <CHeader total={'Цаг тооны бичиг'} />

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
  <View style={{flex: 1}}>
    <FlatList
      style={[localStyles.firstStyle]}
      ListHeaderComponent={<WeekSlider />}
      showsVerticalScrollIndicator={false}
    />
  </View>
);

const SecondRoute = () => (
  <View style={{flex: 1}}>
    <FlatList
      style={[localStyles.firstStyle]}
      ListHeaderComponent={<WestHoroscope />}
      showsVerticalScrollIndicator={false}
    />
  </View>
);

const ThirdRoute = () => (
  <View style={{flex: 1}}>
    <FlatList
      style={[localStyles.firstStyle]}
      ListHeaderComponent={<EastHoroscope />}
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
