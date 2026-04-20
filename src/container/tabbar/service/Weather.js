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
import WestHoroscope from '../../../components/services/west-horoscope';
import WeatherSlider from '../../../components/services/weather-slider';
import HerderSlider from '../../../components/services/herder-weather';

export default function Weather({navigation}) {
  const [index, setIndex] = useState(0);
  const colors = useSelector(state => state.theme.theme);

  const [routes] = useState([
    {key: 'first', title: 'Урьдчилсан мэдээ'},
    {key: 'second', title: 'Малчдад зориулсан'},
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
    <CSafeAreaView style={[{backgroundColor: colors.gray50}]}>
      <CHeader total={'Цаг агаар'} />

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
      ListHeaderComponent={<WeatherSlider />}
      showsVerticalScrollIndicator={false}
    />
  </View>
);

const SecondRoute = () => (
  <View style={{flex: 1}}>
    <FlatList
      style={[localStyles.firstStyle]}
      ListHeaderComponent={<HerderSlider />}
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
