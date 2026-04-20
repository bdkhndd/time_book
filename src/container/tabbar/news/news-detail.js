import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  View,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {commonColor, styles} from '../../../themes';
import FastImage from 'react-native-fast-image';
import Spacer from '../../../common/spacer';
import CText from '../../../components/common/CText';
import {useSelector} from 'react-redux';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import {deviceWidth, isIOS, moderateScale} from '../../../common/constants';
import variables from '../../../constans/variables';
import {fLogoMain, fToMnNowDate} from '../../../utils/formatTime';
import RenderHTML from 'react-native-render-html';
import {useGetCommentsList} from '../../../api/comment';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {Button01, Button02, XClosegray} from '../../../assets/svgs';
import {axiosUserWith, endpoints} from '../../../utils/axios';
import {SlicedName} from '../../../utils/shortDate';
import {CommentActionSheet} from '../../../components/models/CModalsSheet';
import DropDownPicker from 'react-native-dropdown-picker';
import CInput from '../../../components/common/CInput';
import Comments from '../../../components/post-componet/Comments';

const NewsDetail = ({navigation, route}) => {
  const {
    image_path,
    name,
    created_at,
    Aimag,
    description,
    User,
    NewsCategory,
    id,
  } = route?.params?.news;
  //drop down
  const [state, setState] = useState({
    isOpen: false,
    value: 'created_at desc',
    items: [
      {label: 'Сүүлд бичидсэн', value: 'created_at desc'},
      {label: 'Эхэнд бичидсэн', value: 'created_at asc'},
    ],
    delete_id: null,
    edit: null,
    pass_user: null,
  });
  const {
    comments,
    commentsError,
    commentsPagination,
    commentsLoading,
    commentsFetcher,
  } = useGetCommentsList(id, state?.value);

  const colors = useSelector(state => state.theme.theme);
  const safeHtml = typeof description === 'string' ? description : '';
  const commentInputRef = useRef(null);
  const actionSheetRef = useRef(null);
  const [typing, setTyping] = useState('');
  const [parentId, setParentId] = useState(null);
  const [expandedReplies, setExpandedReplies] = useState({});

  const toggleShowReplies = parentId => {
    setExpandedReplies(prev => ({
      ...prev,
      [parentId]: !prev[parentId],
    }));
  };
  const CreateComment = async () => {
    const URL = endpoints.news_comments.create_comment;
    const body = {
      news_id: id,
      comment: typing,
      parent_id: parentId != null ? parentId : null,
    };
    if (typing && id) {
      try {
        await axiosUserWith.post(URL, body);
        await commentsFetcher();
      } catch (error) {
        return error;
      }
    }
  };

  const HandleComment = () => {
    Keyboard.dismiss();
    CreateComment();
    commentInputRef?.current?.value;
    setTyping('');
    setParentId(null);
  };

  const handlePressRightIcon = (id, item) => {
    setState(prev => ({
      ...prev,
      delete_id: id,
      pass_user: item,
    }));
    actionSheetRef.current?.show();
  };

  const handlePressLike = async (id, boolean) => {
    const URL = endpoints.news_comments.create_comment_like;
    const body = {
      news_comment_id: id,
    };
    if (id) {
      try {
        await axiosUserWith.post(URL, body);
        await commentsFetcher();
      } catch (error) {
        return error;
      }
    }
  };
  const handlePressRemove = async id => {
    const URL = endpoints.news_comments.delete_news_comment(id);
    if (id) {
      try {
        actionSheetRef.current?.hide();
        await axiosUserWith.delete(URL);
        await commentsFetcher();
      } catch (error) {
        actionSheetRef.current?.hide();
        return error;
      }
    }
    actionSheetRef.current?.hide();
  };

  const handlePressEdit = async user => {
    console.log('log');
  };
  const onFocusReply = (parent_id, user) => {
    if (commentInputRef.current) {
      setState(prev => ({
        ...prev,
        pass_user: user,
      }));
      setParentId(parent_id);
      commentInputRef.current.focus();
    }
  };

  const handleCancelReply = () => {
    setState(prev => ({
      ...prev,
      pass_user: null,
    }));
    setParentId(null);
  };
  const renderCommentItem = ({item}) => {
    const {ChildComments, id, User} = item;

    return (
      <>
        <Comments
          comments_data={item}
          user_data={item?.User}
          handlePressReply={() => onFocusReply(id, User)}
          handlePressDots={() => handlePressRightIcon(id, item)}
          onPressLikeComment={boolean => handlePressLike(id, boolean)}
        />

        {ChildComments && (
          <View style={[{marginLeft: moderateScale(40)}]}>
            <FlatList
              data={
                expandedReplies[id] ? ChildComments : ChildComments.slice(0, 2)
              }
              ListFooterComponent={
                <>
                  {ChildComments && ChildComments.length > 2 && (
                    <View style={{flex: 1}}>
                      <TouchableOpacity
                        style={[
                          localStyles.showMore,
                          {backgroundColor: colors.gray50},
                        ]}
                        onPress={() => toggleShowReplies(id)}>
                        <CText
                          type={'s12'}
                          fontWeight={'600'}
                          align={'center'}
                          color={colors.gray600}>
                          {expandedReplies[item?.id]
                            ? 'Бүх хариултуудыг хураах'
                            : 'Бүх хариултуудыг харах'}
                        </CText>
                      </TouchableOpacity>
                    </View>
                  )}
                  <Spacer height={16} />
                </>
              }
              renderItem={({item}) => (
                <>
                  <Comments
                    comments_data={item}
                    handlePressDots={() => handlePressRightIcon(item?.id, item)}
                    user_data={item?.User}
                    handlePressReply={() =>
                      onFocusReply(item?.parent_id, item?.User)
                    }
                    onPressLikeComment={boolean =>
                      handlePressLike(item?.id, boolean)
                    }
                  />
                </>
              )}
            />
          </View>
        )}
      </>
    );
  };
  const renderReplyheader = user => {
    const {last_name, first_name} = user;
    return (
      <View style={[styles.rowStart]}>
        <CText color={colors.gray500} type={'r12'}>
          <CText color={colors.gray950} fontWeight={'600'} type={'s12'}>
            {' '}
            {SlicedName(first_name, last_name)}
          </CText>{' '}
          -д хариулж байна
        </CText>
        <CText type={'r12'}>
          {' '}
          {'  '}· {'  '}
        </CText>
        <TouchableOpacity onPress={handleCancelReply} style={[styles.center]}>
          <XClosegray width={15} height={15} />
        </TouchableOpacity>
      </View>
    );
  };
  const renderCommentInput = (
    <View
      style={[localStyles.typingCommentSection, {borderColor: colors.gray100}]}>
      {state.pass_user && parentId && renderReplyheader(state.pass_user)}
      <View style={[styles.rowSpaceBetween]}>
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
    </View>
  );
  const renderBody = (
    <FlatList
      contentContainerStyle={[styles.ph16, styles.pt16, {zIndex: 1}]}
      showsVerticalScrollIndicator={false}
      keyExtractor={(item, index) => index.toString()}
      ListHeaderComponent={
        <View style={{zIndex: 10}}>
          <View style={[styles.flex]}>
            <FastImage
              style={localStyles.imageStyle}
              source={{
                uri: `${variables.IMAGEURL}${image_path}`,
                headers: {Authorization: 'someAuthToken'},
                priority: FastImage.priority.normal,
              }}
              resizeMode={FastImage.resizeMode.cover}
            />
            <Spacer height={16} />
            <View style={styles.flex}>
              <CText color={colors.primary700} type={'m12'}>
                {NewsCategory?.directory_name}
              </CText>
              <Spacer height={4} />
              <CText
                fontWeight={'600'}
                lineHeight={28}
                color={colors.gray950}
                type={'s18'}>
                {name}
              </CText>
            </View>
            <Spacer height={8} />
            <>
              <View style={[styles.rowStart]}>
                <CText color={colors.gray500} type={'m12'}>
                  {fToMnNowDate(created_at)}
                </CText>
                <CText color={colors.gray200} type={'m12'}>
                  {'  '}•{'  '}
                </CText>
                <CText color={colors.gray500} type={'m12'}>
                  {Aimag?.aimag_name}
                </CText>
              </View>
            </>
            <Spacer height={16} />

            <>
              <CText color={colors.gray800} lineHeight={20} type={'r14'}>
                Дэлгэрэнгүй мэдээлэл
              </CText>
              <Spacer height={8} />

              <RenderHTML
                contentWidth={deviceWidth}
                source={{html: safeHtml}}
              />
            </>
            <Spacer height={16} />
            <View
              style={[localStyles.OrgStyles, {borderColor: colors.gray100}]}>
              <FastImage
                style={localStyles.logo}
                source={
                  User?.profile_photo
                    ? {
                        uri: `${variables.IMAGEURL}${User.profile_photo}`,
                        headers: {Authorization: 'someAuthToken'},
                        priority: FastImage.priority.normal,
                      }
                    : fLogoMain()
                }
                resizeMode={FastImage.resizeMode.cover}
              />
              <View style={[styles.ml10]}>
                <CText
                  numberOfLines={2}
                  fontWeight={'600'}
                  lineHeight={20}
                  color={colors.gray800}
                  type={'s14'}>
                  {User?.first_name}
                </CText>
              </View>
            </View>

            <Spacer height={28} />

            {!commentsError && commentsLoading == false && (
              <View style={[styles.rowSpaceBetween, {flex: 1}]}>
                <View>
                  <CText
                    color={colors.gray950}
                    lineHeight={20}
                    fontWeight={'600'}
                    type={'s16'}>
                    {commentsPagination?.total_elements} сэтгэгдэл
                  </CText>
                </View>
                <View style={{zIndex: 1000}}>
                  <DropDownPicker
                    open={state.isOpen}
                    value={state.value}
                    listMode="SCROLLVIEW"
                    dropDownDirection="TOP"
                    items={state.items}
                    setOpen={isOpen => setState(prev => ({...prev, isOpen}))}
                    setValue={callback =>
                      setState(prev => ({...prev, value: callback(prev.value)}))
                    }
                    setItems={items => setState(prev => ({...prev, items}))}
                    placeholder="Сүүлд бичигдсэн"
                    style={localStyles.dropdown}
                    dropDownContainerStyle={[
                      localStyles.dropdownContainer,
                      {zIndex: 1000, elevation: 999},
                    ]}
                    disableBorderRadius={false}
                    textStyle={[
                      {fontWeight: '500', color: colors.gray600, fontSize: 14},
                    ]}
                  />
                </View>
              </View>
            )}
            <Spacer height={4} />
          </View>
          <Spacer height={16} />
        </View>
      }
      data={!commentsError && comments}
      renderItem={
        !commentsError && commentsLoading == false && renderCommentItem
      }
    />
  );

  return (
    <CSafeAreaView style={[localStyles.root, {backgroundColor: colors.gray50}]}>
      <KeyboardAvoidingView
        behavior={isIOS ? 'padding' : null}
        style={localStyles.root}>
        <CHeader total={'Дэлгэрэнгүй'} />
        {renderBody}
        {renderCommentInput}

        <CommentActionSheet
          SheetRef={actionSheetRef}
          onPressRemove={() => handlePressRemove(state.delete_id)}
          onPressEdit={() => handlePressEdit(state.pass_user)}
        />
      </KeyboardAvoidingView>
    </CSafeAreaView>
  );
};

export default NewsDetail;

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
  imageStyle: {
    height: moderateScale(200),
    width: deviceWidth - moderateScale(32),
    borderRadius: moderateScale(16),
  },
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
  filterButton: {
    ...styles.rowSpaceBetween,
    ...styles.pv8,
    ...styles.ph16,
    borderRadius: moderateScale(999),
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
    ...styles.ph16,
    ...styles.pb16,
    ...styles.pt10,
    borderTopWidth: moderateScale(1),
  },
  inputBoxStyle: {
    ...styles.ml5,
  },
  showMore: {
    width: '60%',
    borderRadius: moderateScale(999),
    ...styles.ph16,
    ...styles.pv8,
  },

  dropdown: {
    borderColor: commonColor.gray50,
    backgroundColor: commonColor.gray50,
    width: deviceWidth / 2,
    borderRadius: moderateScale(999),
  },
  dropdownContainer: {
    borderColor: commonColor.gray50,
    width: deviceWidth / 2,
  },
});
