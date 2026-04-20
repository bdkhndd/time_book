import {FlatList, StyleSheet, View} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import CText from '../common/CText';
import {styles} from '../../themes';
import Spacer from '../../common/spacer';
import {useSelector} from 'react-redux';
import {deviceWidth, moderateScale} from '../../common/constants';
import LessonListCard from './lesson-card';
const LessonDetailSecond = ({data, lesson}) => {
  const colors = useSelector(state => state.theme.theme);
  const {title, Lessons} = data;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const playerRef = useRef(null);
  const progress = useRef(0);
  const [state, setState] = useState({
    video_url: null,
    thumbnail_url: null,
  });

  const handlePressLesson = (item, index) => {
    setSelectedIndex(index);
    setState(prev => ({
      ...prev,
      video_url: item?.video_url,
      thumbnail_url: item?.thumbnail_url,
    }));
  };

  useEffect(() => {
    if (Lessons?.length > 0) {
      const firstLesson = Lessons[0];
      setState({
        video_url: firstLesson.video_url,
        thumbnail_url: firstLesson.thumbnail_url,
      });
    }
  }, [Lessons]);

  //bbb
  const renderLesson = ({item, index}) => {
    return (
      <>
        <LessonListCard
          data={item}
          onPress={() => handlePressLesson(item, index)}
          index={index}
          isSelected={index === selectedIndex}
        />
      </>
    );
  };

  ///jjjj
  return (
    <>
      <FlatList
        style={[styles.ph16, styles.pt16]}
        showsVerticalScrollIndicator={false}
       
      />
    </>
  );
};

export default LessonDetailSecond;

const localStyles = StyleSheet.create({
  logo: {
    height: moderateScale(40),
    width: moderateScale(40),
  },
  OrgStyles: {
    borderWidth: moderateScale(1),
    borderRadius: moderateScale(12),
    ...styles.ph16,
    ...styles.pv12,
    ...styles.rowStart,
  },
  playButton: {
    backgroundColor: 'red',
  },
  backgroundVideo: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
