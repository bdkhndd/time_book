import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {moderateScale} from '../../common/constants';
import {styles} from '../../themes';
import CText from '../common/CText';
import {Dots, Like_fill, Liked_Filled_out} from '../../assets/svgs';
import {SlicedName} from '../../utils/shortDate';
import variables from '../../constans/variables';
import {fLogoMain, fToMnNow} from '../../utils/formatTime';
import {useSelector} from 'react-redux';
import {getUserId} from '../../utils/asyncstorage';
import {useBoolean} from '../../hook/useBoolean';

const Comments = ({
  index,
  onPressLikeComment,
  comments_data,
  user_data,
  handlePressReply,
  handlePressDots,
}) => {
  const colors = useSelector(state => state.theme.theme);
  const {comment, user_id, created_at, like_count, is_liked} = comments_data;
  const {profile_photo, first_name, last_name} = user_data;
  const [userId, setUserId] = useState(null);
  const like = useBoolean(is_liked);
  const [count, setCount] = useState(like_count);
  const onPressLike = () => {
    like.onToggle();
    onPressLikeComment(like.value);
    if (!like.value) {
      setCount(prev => prev + 1);
    } else {
      setCount(prev => Math.max(prev - 1, 0));
    }
  };

  useEffect(() => {
    const fetchUserId = async () => {
      const id = await getUserId();
      setUserId(id);
    };

    fetchUserId();
  }, []);

  return (
    <View key={index} style={localStyles.container}>
      <Image
        style={localStyles.avatar}
        source={
          profile_photo
            ? {uri: `${variables.IMAGEURL}${profile_photo}`}
            : fLogoMain()
        }
      />
      <View style={[localStyles.text]}>
        <View style={[styles.rowSpaceBetween]}>
          <CText
            color={colors.gray950}
            lineHeight={20}
            type={'s14'}
            fontWeight={'600'}>
            {SlicedName(first_name, last_name)}
          </CText>
          {user_id == userId && (
            <TouchableOpacity onPress={handlePressDots}>
              <Dots />
            </TouchableOpacity>
          )}
        </View>
        <CText
          color={colors.gray800}
          type={'r14'}
          fontWeight={'400'}
          lineHeight={20}>
          {comment}
        </CText>
        <View style={[styles.rowSpaceBetween, {paddingTop: 8}]}>
          <View style={[styles.rowStart]}>
            <CText type={'r12'}>{fToMnNow(created_at)}</CText>
            <CText type={'r12'}> · </CText>
            <TouchableOpacity onPress={handlePressReply}>
              <CText type={'r12'}>Хариулах</CText>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={onPressLike}
            style={styles.rowSpaceBetween}>
            {like.value == true ? (
              <Like_fill width={16} height={16} />
            ) : (
              <Liked_Filled_out width={16} height={16} />
            )}
            <CText color={colors.gray500} type={'m12'} style={styles.pl5}>
              {count}
            </CText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Comments;

const localStyles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    ...styles.mb16,
  },
  avatar: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(999),
  },
  text: {
    ...styles.pl10,
    ...styles.flex,
  },
});
