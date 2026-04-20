import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {useSelector} from 'react-redux';
import {styles} from '../../themes';
import FastImage from 'react-native-fast-image';
import {moderateScale} from '../../common/constants';
import {Heart, HeartRed, Message, Share, Share07} from '../../assets/svgs';
import variables from '../../constans/variables';
import Spacer from '../../common/spacer';
import {useBoolean} from '../../hook/useBoolean';

const DetailBody = ({data}) => {
  const {User, image_path, description, like_count, isLike} = data;
  const colors = useSelector(state => state.theme.theme);
  const toggleLike = useBoolean(isLike);

  const handlePressToggle = () => {
    toggleLike.onToggle();
  };
  return (
    <View style={[localStyles.container, {borderColor: colors.gray100}]}>
      <View style={[styles.m16]}>
        <CText
          numberOfLines={5}
          fontWeight={'400'}
          lineHeight={20}
          color={colors.gray800}
          type={'r13'}>
          {description}
        </CText>
      </View>
      {image_path && (
        <FastImage
          style={localStyles.imageStyle}
          source={{
            uri: `${variables.IMAGEURL}${image_path}`,
            headers: {Authorization: 'someAuthToken'},
            priority: FastImage.priority.normal,
          }}
        />
      )}
      <View style={[styles.m16]}>
        <View style={[styles.rowSpaceBetween]}>
          <TouchableOpacity
            onPress={handlePressToggle}
            style={[localStyles.actionStyles]}>
            {toggleLike?.value == false ? <Heart /> : <HeartRed />}
            <CText
              style={styles.ml5}
              numberOfLines={5}
              fontWeight={'500'}
              lineHeight={20}
              color={colors.gray500}
              type={'r14'}>
              Талаагдсан
            </CText>
          </TouchableOpacity>
          <TouchableOpacity style={[localStyles.actionStyles]}>
            <Message width={20} height={20} />
            <CText
              style={styles.ml5}
              numberOfLines={5}
              fontWeight={'500'}
              lineHeight={20}
              color={colors.gray500}
              type={'r14'}>
              Сэтгэгдэл
            </CText>
          </TouchableOpacity>
          <TouchableOpacity style={[localStyles.actionStyles]}>
            <Share width={20} height={20} />
            <CText
              style={styles.ml5}
              numberOfLines={5}
              fontWeight={'500'}
              lineHeight={20}
              color={colors.gray500}
              type={'r14'}>
              Хуваалцах
            </CText>
          </TouchableOpacity>
        </View>
        {like_count != 0 && (
          <View style={[localStyles.actionStyles]}>
            <Spacer height={10} />
            <HeartRed />
            <CText
              style={styles.ml5}
              numberOfLines={5}
              fontWeight={'500'}
              lineHeight={20}
              color={colors.gray700}
              type={'m14'}>
              {like_count}
            </CText>
            <Spacer height={10} />
          </View>
        )}
        <Spacer height={10} />
        <View style={[localStyles.actionStyles]}>
          <Share07 />
          <CText
            style={styles.ml5}
            numberOfLines={5}
            fontWeight={'500'}
            lineHeight={20}
            color={colors.gray700}
            type={'r14'}>
            0 хуваалцсан
          </CText>
        </View>
      </View>
    </View>
  );
};

export default DetailBody;

const localStyles = StyleSheet.create({
  container: {
    borderBottomWidth: moderateScale(1),
  },
  imageStyle: {
    height: moderateScale(390),
  },
  actionStyles: {
    ...styles.rowStart,
  },
});
