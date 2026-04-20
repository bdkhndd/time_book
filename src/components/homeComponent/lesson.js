import {View, FlatList} from 'react-native';
import React from 'react';
import SubHeader from '../SubHeader';
import {styles} from '../../themes';
import LessonCard from '../card/LessonCard';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';
import Spacer from '../../common/spacer';

const Lesson = ({course, onPressSeeAll}) => {
  const {data, error, loading} = course;
  const navigation = useNavigation();
  const handleCourse = item => {
    navigation.navigate(StackNav.CourseDetail, {course: item});
  };
  const renderItems = ({item, index}) => {
    return <LessonCard itm={item} onPressCard={() => handleCourse(item)} />;
  };
  return (
    <>
      {loading == false && !error && (
        <>
          <View style={[styles.ph16]}>
            <SubHeader
              title1={'Санал болгох сургалт'}
              title2={'Бүгд'}
              type1={'r12'}
              onPressSeeAll={onPressSeeAll}
            />
          </View>
          <FlatList
            data={data}
            renderItem={renderItems}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            horizontal
            contentContainerStyle={[styles.ph16, styles.pt12]}
          />

          <Spacer height={16} />
        </>
      )}
    </>
  );
};

export default Lesson;
