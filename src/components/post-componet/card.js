import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {UserHeader} from '../profile/user-header';
import {useSelector} from 'react-redux';
import {styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import CText from '../common/CText';
import FastImage from 'react-native-fast-image';
import BottomActions from './bottom-actions';
import variables from '../../constans/variables';

const Card = ({
  onPressCard,
  onPressHeader,
  post_data,
  onPressLike,
  onPressComment,
}) => {
  const {image_path, User, id, description, created_at} = post_data;
  const colors = useSelector(state => state.theme.theme);

  return (
    <TouchableOpacity
      onPress={onPressCard}
      style={[localStyles.container, {backgroundColor: colors.white}]}>
      <UserHeader
        onPressHeader={onPressHeader}
        user={User}
        created_at={created_at}
        aimag_name={post_data?.Aimag?.aimag_name}
        sum_name={post_data?.Sum?.sum_name}
      />
      <View style={[styles.ph16, styles.pt4, styles.pb12]}>
        <CText
          numberOfLines={5}
          fontWeight={'400'}
          lineHeight={20}
          color={colors.gray800}
          type={'r14'}>
          {description}
        </CText>
      </View>
      <FastImage
        style={localStyles.imageStyle}
        source={{
          uri: `${variables.IMAGEURL}${image_path}`,
          headers: {Authorization: 'someAuthToken'},
          priority: FastImage.priority.normal,
        }}
      />
      <BottomActions
        data={post_data}
        onPressLike={onPressLike}
        onPressComment={onPressComment}
      />
    </TouchableOpacity>
  );
};

export default Card;

const localStyles = StyleSheet.create({
  container: {
    ...styles.mh16,
    ...styles.mt16,
    borderRadius: moderateScale(16),
  },
  imageStyle: {
    height: moderateScale(200),
  },
});
