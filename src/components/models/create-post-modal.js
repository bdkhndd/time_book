// Libraries import
import React, {useContext, useEffect, useRef, useState} from 'react';
import {
  Animated,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {useSelector} from 'react-redux';

// Local import
import {deviceWidth, moderateScale} from '../../common/constants';
import {styles} from '../../themes';
import {ModalHeader} from '../common/CHeader';
import CSafeAreaView from '../common/CSafeAreaView';
import {UserHeaderOnPost} from '../profile/user-header';
import typography from '../../themes/typography';
import BottomSheet from 'react-native-simple-bottom-sheet';
import {CreatePostActions} from '../../common/test';
import SelectFile from '../post-componet/select-file';
import FastImage from 'react-native-fast-image';
import {XClosegray} from '../../assets/svgs';
import {endpoints} from '../../utils/axios';
import {AuthContext} from '../../context/AuthContext/authContext';

const CreatePostModal = props => {
  const colors = useSelector(state => state.theme.theme);
  const {visible, onPressModalClose, onPressCloseCreateModal, onPressSuccess} =
    props;
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const [state, setState] = useState({
    images: [],
    keyboardVisible: false,
    Description: '',
    ImagePath: [],
    Privacy: '12314',
  });
  const {
    handlers: {POSTFETCHER},
  } = useContext(AuthContext);

  const removeByIndex = indexToRemove => {
    setState(prev => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== indexToRemove),
    }));
  };

  const handlePressCreatePost = async () => {
    if (state?.images && state?.images.length > 0) {
      try {
        const formData = new FormData();
        state.images.forEach(image => {
          formData.append('ImagePath', {
            uri: image,
            type: 'image/jpeg',
            name: image || 'image.jpg',
          });
        });
        formData.append('Description', state?.Description);
        formData.append('Privacy', state?.Privacy);

        POSTFETCHER(
          `${endpoints.post.create_post}`,
          true,
          formData,
          'multipart/form-data',
        )
          .then(res => {
            if (res?.status === 200) {
              onPressCloseCreateModal();
            }
          })
          .catch(e => {
            return e;
          })
          .finally(e => {
            return e;
          });
      } catch (error) {
        return error;
      }
    }
  };
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      },
    );
    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const renderPut = ({item}) => {
    const {id, icon, name, type} = item;

    return (
      <SelectFile
        vertical={false}
        id={id}
        icon={icon}
        type={type}
        name={name}
        onFile={newFiles =>
          setState(prev => ({
            ...prev,
            images: [...prev.images, ...newFiles],
          }))
        }
      />
    );
  };
  const renderPutHorizantal = ({item}) => {
    const {id, icon, name, type} = item;

    return (
      <SelectFile
        vertical={true}
        id={id}
        icon={icon}
        type={type}
        onFile={newFiles =>
          setState(prev => ({
            ...prev,
            images: [...prev.images, ...newFiles],
          }))
        }
      />
    );
  };
  const rendereSelectedImages = ({item, index}) => {
    return (
      <View style={localStyles.imageContainer}>
        <FastImage
          style={[
            {
              height: deviceWidth - moderateScale(100),
              width: deviceWidth - moderateScale(100),
              borderRadius: 10,
            },
          ]}
          source={{
            uri: item,
            headers: {Authorization: 'someAuthToken'},
          }}
          resizeMode={FastImage.resizeMode.cover}
        />
        <TouchableOpacity
          onPress={() => removeByIndex(index)}
          style={{
            position: 'absolute',
            right: 20,
            top: 20,
            backgroundColor: colors.gray950,
            borderRadius: 999,
            padding: 5,
          }}>
          <XClosegray />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <>
      <Modal animationType="slide" transparent={true} visible={visible}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{flex: 1}}>
          <View style={[localStyles.modalMainContainer, {flex: 1}]}>
            <CSafeAreaView>
              <ModalHeader
                total={'Шинэ пост'}
                onPressBack={onPressCloseCreateModal}
                onPressRightIcon={handlePressCreatePost}
              />
              <FlatList
                style={[{backgroundColor: colors.gray50}]}
                ListHeaderComponent={
                  <>
                    <UserHeaderOnPost />
                    <View style={[localStyles.textCotainer]}>
                      <View style={[styles.ph16, styles.pt4, styles.pb24]}>
                        <TextInput
                          onChangeText={text =>
                            setState(prev => ({
                              ...prev,
                              Description: text, // or whatever key you're updating
                            }))
                          }
                          value={state.Description}
                          multiline
                          returnKeyType="done"
                          placeholder="Та юу бодож байна?"
                          placeholderTextColor={colors.gray500}
                          style={[localStyles.inputBoxStyle, colors.gray500]}
                        />
                      </View>
                      <FlatList
                        data={state?.images}
                        horizontal
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={rendereSelectedImages}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={[styles.ph16]}
                      />
                    </View>
                  </>
                }
              />
            </CSafeAreaView>
          </View>
          {!keyboardVisible && (
            <BottomSheet
              lineStyle={localStyles.line}
              // isOpen={!keyboardVisible}
              wrapperStyle={localStyles.bottomContainerStyle}>
              {onScrollEndDrag => (
                <FlatList
                  data={CreatePostActions}
                  renderItem={renderPut}
                  onScrollEndDrag={onScrollEndDrag}
                  style={[styles.pb50]}
                />
              )}
            </BottomSheet>
          )}

          {keyboardVisible && (
            <Animated.View
              style={[styles.p16, {backgroundColor: colors.white}]}>
              <FlatList
                data={CreatePostActions}
                renderItem={renderPutHorizantal}
                horizontal
                keyboardShouldPersistTaps="handled"
              />
            </Animated.View>
          )}
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
};

const localStyles = StyleSheet.create({
  modalMainContainer: {
    ...styles.flex,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dark background to cover the screen
    // justifyContent: 'flex-end',
  },

  inputBoxStyle: {
    marginTop: 0,
    paddingTop: 0,
    ...typography.fontSizes.f18,
    ...typography.fontWeights.Regular,
    fontWeight: '400',
    lineHeight: 28,
  },

  inputContainerStyle: {
    borderWidth: moderateScale(0),
    borderRadius: moderateScale(8),
    paddingHorizontal: moderateScale(16),
  },
  textCotainer: {
    ...styles.flex,
  },

  bottomContainerStyle: {
    flex: 1,
    elevation: 12,
    paddingHorizontal: 21,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
    backgroundColor: '#ffffff',
  },
  line: {
    width: 40,
    backgroundColor: '#D5DDE0',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  imageContainer: {
    marginRight: 10,
    marginBottom: 10,
    position: 'relative',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
});

export default CreatePostModal;
