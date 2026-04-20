import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {styles} from '../../themes';
import {Heart, HeartRed, Message, Share} from '../../assets/svgs';
import CText from '../common/CText';
import {useSelector} from 'react-redux';

const BottomActions = ({data, onPressLike, onPressShare, onPressComment}) => {
  const {like_count, is_liked, comment_count} = data;
  const colors = useSelector(state => state.theme.theme);

  return (
    <View style={[localStyles.container]}>
      <View style={[styles.rowStart]}>
        <TouchableOpacity onPress={onPressLike} style={[styles.rowStart]}>
          {is_liked ? <HeartRed /> : <Heart />}
          <CText
            style={[styles.pl4]}
            lineHeight={20}
            color={colors.gray500}
            type={'m14'}>
            {like_count}
          </CText>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onPressComment}
          style={[styles.rowStart, styles.pl12]}>
          <Message />
          <CText
            style={[styles.pl4]}
            lineHeight={20}
            color={colors.gray500}
            type={'m14'}>
            {comment_count}
          </CText>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={onPressShare} style={[styles.rowStart]}>
        <Share />
        <CText
          style={[styles.pl4]}
          lineHeight={20}
          color={colors.gray500}
          type={'m14'}>
          0
        </CText>
      </TouchableOpacity>
    </View>
  );
};

export default BottomActions;

const localStyles = StyleSheet.create({
  container: {
    ...styles.p16,
    ...styles.rowSpaceBetween,
  },
});
