// Library Imports
import {
  FlatList,
  KeyboardAvoidingView,
  StyleSheet,
  TouchableOpacity,
  View,
  Keyboard,
} from 'react-native';
import React, {useRef, useState} from 'react';

// General usage imports
import {useSelector} from 'react-redux';

// Redux
import {commonColor, styles} from '../../../themes';
import {AppBarWithUser} from '../../../components/common/CHeader';
import {isIOS, moderateScale} from '../../../common/constants';
import CInput from '../../../components/common/CInput';
import {Button01, Button02} from '../../../assets/svgs';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import DetailBody from '../../../components/post-componet/detail-body';
import {useGetCommentList} from '../../../api/post';
import Comments from '../../../components/post-componet/Comments';

// rendering detail screen on comments  ----------------------------------------------------------------------------
export default function Details({navigation, route}) {
  const colors = useSelector(state => state.theme.theme);
  const {User, created_at, description, id} = route?.params;
  const data = route?.params;
  const MoreSheetRef = useRef();
  const commentInputRef = useRef(null);
  const [typing, setTyping] = useState('');
  const {pComments} = useGetCommentList(id);

  console.log(data);

  const HandleComment = () => {
    Keyboard.dismiss();
    // CreateComment();
    commentInputRef?.current?.value; // Add this line
    setTyping('');
  };
  const renderComment = ({item, index}) => {
    const {User} = item;
    return (
      <View style={[styles.ph16]}>
        <Comments
          comments_data={item}
          user_data={User}
          handlePressReply={() => onFocusReply(id, User)}
          handlePressDots={() => handlePressRightIcon(id, item)}
          onPressLikeComment={boolean => handlePressLike(id, boolean)}
        />
      </View>
    );
  };
  return (
    <CSafeAreaView
      style={[styles.flex, {backgroundColor: colors.backgroundColor}]}>
      <KeyboardAvoidingView
        // keyboardVerticalOffset={isIOS ? moderateScale(50) : null}
        behavior={isIOS ? 'padding' : null}
        style={[localStyles.root]}>
        <AppBarWithUser user_data={User} post_data={data} />
        <FlatList
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          data={pComments}
          renderItem={renderComment}
          ListHeaderComponent={
            <>
              <DetailBody data={data} />
            </>
          }
        />
        <View
          style={[
            localStyles.typingCommentSection,
            {borderColor: colors.gray100},
          ]}>
          <View style={[styles.flex, styles.pr8]}>
            <CInput
              fieldRef={commentInputRef}
              placeHolder={'Сэтгэгдэл бичих'}
              _value={typing}
              autoCapitalize={'none'}
              toGetTextFieldValue={setTyping}
              inputBoxStyle={[localStyles.inputBoxStyle]}
              inputContainerStyle={localStyles.inputContainerStyle}
            />
          </View>
          <TouchableOpacity
            disabled={!typing.trim()}
            onPress={typing.trim() ? HandleComment : null}
            style={[localStyles.button]}>
            {typing.trim() ? <Button02 /> : <Button01 />}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
  commentCount: {
    ...styles.ph16,
    ...styles.pv10,
    borderBottomWidth: moderateScale(1),
    borderColor: commonColor.grayScale1,
    backgroundColor: commonColor.grayScale25,
  },
  inputContainerStyle: {
    borderWidth: moderateScale(1),
    borderRadius: moderateScale(999),
    height: moderateScale(44),
  },
  button: {
    borderRadius: moderateScale(8),
  },
  typingCommentSection: {
    ...styles.rowSpaceBetween,
    ...styles.ph16,
    ...styles.pb16,
    ...styles.pt10,
    borderTopWidth: moderateScale(1),
  },
  inputBoxStyle: {
    ...styles.ml5,
  },
});
