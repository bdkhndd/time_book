import {StyleSheet, View} from 'react-native';
import React from 'react';
import {FlatList} from 'react-native';
import {useGetCourse} from '../../api/home';
import CourseHorizantal from './course-horizantall';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {StackNav} from '../../navigation/NavigationKeys';
import CText from '../common/CText';
import {styles} from '../../themes';

const MyLesson = () => {
  const colors = useSelector(state => state.theme.theme);
  const navigation = useNavigation();
  const {course, courseLoading, courseError, courseFetcher} = useGetCourse();
  const handleCourse = item => {
    navigation.navigate(StackNav.CourseDetail, {course: item});
  };
  const renderVertical = ({item, index}) => {
    return (
      <View style={[styles.ph16]}>
        <CourseHorizantal item={item} onPress={() => handleCourse(item)} />
      </View>
    );
  };
  return (
    <View style={[localStyles.container, {backgroundColor: colors.gray50}]}>
      <FlatList
        data={course}
        renderItem={renderVertical}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={[styles.ph16, styles.pt16, styles.pb12]}>
            <CText
              lineHeight={28}
              fontWeight={'600'}
              type={'s18'}
              color={colors.gray950}>
              Миний сургалтууд
            </CText>
          </View>
        }
      />
    </View>
  );
};

export default MyLesson;
const localStyles = StyleSheet.create({
  container: {},
});
