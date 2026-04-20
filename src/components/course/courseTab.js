import {FlatList, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {styles} from '../../themes';
import {useSelector} from 'react-redux';
import {useGetCourse} from '../../api/home';
import {useNavigation} from '@react-navigation/native';
import LessonCard from '../card/LessonCard';
import CourseHorizantal from './course-horizantall';
import {StackNav} from '../../navigation/NavigationKeys';

const CourseTab = () => {
  const colors = useSelector(state => state.theme.theme);
  const navigation = useNavigation();
  const {course, courseLoading, courseError, courseFetcher} = useGetCourse();
  const handleCourse = item => {
    navigation.navigate(StackNav.CourseDetail, {course: item});
  };

  const renderItems = ({item, index}) => {
    return <LessonCard itm={item} onPressCard={() => handleCourse(item)} />;
  };
  const renderVertical = ({item, index}) => {
    return (
      <View style={[styles.ph16]}>
        <CourseHorizantal item={item} onPress={() => handleCourse(item)} />
      </View>
    );
  };

  const RenderFirstElement = (
    <FlatList
      ListHeaderComponent={
        <>
          <View style={[styles.ph16, styles.pt16, styles.pb12]}>
            <CText
              lineHeight={28}
              fontWeight={'600'}
              type={'s18'}
              color={colors.gray950}>
              Танд санал болгох
            </CText>
          </View>
          <FlatList
            data={course}
            renderItem={renderItems}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            horizontal
            style={[styles.pl16]}
          />
        </>
      }
      ListFooterComponent={
        <FlatList
          data={course}
          renderItem={renderVertical}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.center]}
          ListHeaderComponent={
            <View style={[styles.ph16, styles.pt16, styles.pb12]}>
              <CText
                lineHeight={28}
                fontWeight={'600'}
                type={'s18'}
                color={colors.gray950}>
                Сургалтууд
              </CText>
            </View>
          }
        />
      }
    />
  );
  return RenderFirstElement;
};

export default CourseTab;
