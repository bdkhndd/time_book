import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {deviceWidth, moderateScale} from '../../common/constants';
import CText from '../common/CText';
import {commonColor, styles} from '../../themes';
import HTML from 'react-native-render-html';
import {
  Comment,
  Like_fill,
  Liked_Filled_out,
  Share_Post,
} from '../../assets/svgs';
import {R_FONT_14_POST} from '../../themes/htmlStyle';
import {useBoolean} from '../../hook/useBoolean';
import CImage from '../common/CImage';

const Card = ({
  onPressCard,
  onPressProfile,
  onPressMore,
  hasAction = false,
  disabled = false,
  data,
  onPressComment,
  //
  onHandleLike,
  //
  onPressShare,
}) => {
  const {
    post_description,
    post_image,
    like_count,
    comment_count,
    created_at,
    Herder,
    is_liked,
    Aimag,
    Sum,
    share_count,
    is_active,
  } = data;

  const like = useBoolean(is_liked);

  const [likeCount, setLikeCount] = useState(like_count);

  // Replace 'yourImageSource' with the actual source of your image

  const onPressLike = () => {
    like.onToggle();
    if (like.value) {
      setLikeCount(prev => prev - 1);
    } else {
      setLikeCount(prev => prev + 1);
    }
    onHandleLike();
  };

  const renderImage = ({item, index}) => {
    return (
      <>
        <CImage index={index} image={item} />
      </>
    );
  };
  return (
    <TouchableOpacity
      onPress={onPressCard}
      disabled={disabled}
      style={localStyles.cardContainer}>
      <View style={[styles.ph16]}></View>
      {!!post_description && (
        <View style={[localStyles.description]}>
          <HTML
            contentWidth={deviceWidth}
            tagsStyles={R_FONT_14_POST}
            source={{html: post_description}}
          />
        </View>
      )}
      <FlatList
        data={post_image}
        renderItem={renderImage}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        horizontal
      />
      <View style={[styles.rowSpaceBetween, styles.ph16, styles.mv12]}>
        <View style={styles.rowStart}>
          <TouchableOpacity
            onPress={onPressLike}
            style={[
              localStyles.like,
              {
                backgroundColor: like.value
                  ? commonColor.red50
                  : commonColor.grayScale1,
              },
            ]}>
            {like.value === false ? <Liked_Filled_out /> : <Like_fill />}

            <CText
              style={styles.pl5}
              color={
                like.value === false
                  ? commonColor.grayScale3
                  : commonColor.red500
              }
              type={'m14'}>
              {likeCount}
            </CText>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onPressComment}
            style={localStyles.comment_Share}>
            <Comment />
            <CText
              color={commonColor.grayScale3}
              style={styles.pl5}
              type={'m14'}>
              {comment_count}
            </CText>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={onPressShare}
          style={[localStyles.comment_Share]}>
          <Share_Post />
          <CText color={commonColor.grayScale3} style={styles.pl5} type={'m14'}>
            {share_count}
          </CText>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default Card;

const localStyles = StyleSheet.create({
  cardContainer: {
    borderBottomWidth: moderateScale(1),
    borderColor: commonColor.grayScale1,
  },
  like: {
    borderRadius: moderateScale(999),
    ...styles.pv10,
    ...styles.ph10,
    ...styles.rowStart,
    ...styles.mr8,
  },
  comment_Share: {
    backgroundColor: commonColor.grayScale1,
    borderRadius: moderateScale(999),
    ...styles.pv10,
    ...styles.ph10,
    ...styles.rowStart,
    ...styles.mr8,
  },

  description: {
    ...styles.ph16,
    paddingTop: 4,
    paddingBottom: 12,
  },
});
