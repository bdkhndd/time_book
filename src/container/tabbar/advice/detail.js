import {FlatList, StyleSheet, View} from 'react-native';
import React, {useRef} from 'react';
import {useSelector} from 'react-redux';

//utils

//components

import FastImage from 'react-native-fast-image';
import {CHeader} from '../../../components/common/CHeader';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {styles} from '../../../themes';
import {moderateScale} from '../../../common/constants';
import CText from '../../../components/common/CText';
import Spacer from '../../../common/spacer';
import variables from '../../../constans/variables';
import {fToMnNowDate} from '../../../utils/formatTime';
import {Share_line_dark} from '../../../assets/svgs';
import AdviceUser from '../../../components/profile/advice-user-header';

const AdviceDetail = ({navigation, route}) => {
  console.log(route);
  const {description, User, title, image_path, created_at, AdviceCategory} =
    route?.params;
  const colors = useSelector(state => state.theme.theme);
  const actionSheetRef = useRef(null);

  const handlePressRightIcon = () => {
    actionSheetRef.current?.show();
  };

  const headerComponent = () => {
    return (
      <View style={[localStyles.container]}>
        <FastImage
          style={localStyles.ImageStyle}
          source={{
            uri: `${variables.IMAGEURL}${image_path}`,
            headers: {Authorization: 'someAuthToken'},
            priority: FastImage.priority.normal,
          }}
        />
        <Spacer height={16} />
        <AdviceUser user={User} />
        <View>
          <CText
            fontWeight={'600'}
            lineHeight={28}
            color={colors.gray950}
            type={'s18'}>
            {title}
          </CText>
          <Spacer height={8} />
          <View style={[styles.rowStart]}>
            <CText color={colors.gray500} type={'m12'}>
              {fToMnNowDate(created_at)}
            </CText>
            <CText color={colors.gray200} type={'m12'}>
              {' '}
              •{' '}
            </CText>
            <CText color={colors.gray500} type={'m12'}>
              {AdviceCategory?.directory_name}
            </CText>
          </View>
        </View>
        <Spacer height={16} />
        <CText
          fontWeight={'400'}
          lineHeight={20}
          color={colors.gray700}
          type={'r14'}>
          {description}
        </CText>
      </View>
    );
  };
  return (
    <CSafeAreaView style={[styles.flex, {backgroundColor: colors.gray50}]}>
      <View style={[styles.flex, {backgroundColor: colors.gray50}]}>
        <CHeader
          total={'Зөвлөгөө'}
          rightIcon={<Share_line_dark />}
          onPressRightIcon={handlePressRightIcon}
        />
        <FlatList
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={[localStyles.contentStyles]}
          ListHeaderComponent={headerComponent}
        />
      </View>
    </CSafeAreaView>
  );
};

export default AdviceDetail;
const localStyles = StyleSheet.create({
  contentStyles: {
    ...styles.p16,
  },
  ImageStyle: {
    height: moderateScale(220),
    borderRadius: moderateScale(16),
  },
  container: {
    flex: 1,
  },
});
