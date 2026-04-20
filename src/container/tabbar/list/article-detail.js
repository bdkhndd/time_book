import {FlatList, StyleSheet, View} from 'react-native';
import React, {useRef} from 'react';
import {useSelector} from 'react-redux';

//utils
import {Share_line_dark} from '../../../assets/svgs';
import {styles} from '../../../themes';

//components
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import CText from '../../../components/common/CText';
import FastImage from 'react-native-fast-image';
import {deviceWidth, moderateScale} from '../../../common/constants';
import variables from '../../../constans/variables';
import Spacer from '../../../common/spacer';
import {fToMnNowDate, SDayArray} from '../../../utils/formatTime';
import RenderHTML from 'react-native-render-html';

const ArticleDetail = ({navigation, route}) => {
  const {title, image_path, content, published_date, Category} = route?.params;

  console.log(route?.params);

  const colors = useSelector(state => state.theme.theme);
  const actionSheetRef = useRef(null);

  const handlePressRightIcon = () => {
    actionSheetRef.current?.show();
  };

  const safeHtml = typeof content === 'string' ? content : '';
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
        <View>
          <View style={[styles.rowStart]}>
            <CText color={colors.gray500} type={'m12'}>
              {fToMnNowDate(published_date)}
            </CText>
            <CText color={colors.gray200} type={'m12'}>
              {' '}
              •{' '}
            </CText>
            <CText color={colors.gray500} type={'m12'}>
              {Category?.directory_name}
            </CText>
            <CText color={colors.gray200} type={'m12'}>
              {' '}
              •{' '}
            </CText>
            <CText color={colors.gray500} type={'m12'}>
              Эх сурвалж
            </CText>
          </View>
          <CText
            fontWeight={'600'}
            lineHeight={28}
            color={colors.gray950}
            type={'s18'}>
            {title}
          </CText>
        </View>
        <Spacer height={16} />
        <RenderHTML contentWidth={deviceWidth} source={{html: safeHtml}} />
      </View>
    );
  };
  return (
    <CSafeAreaView style={[styles.flex, {backgroundColor: colors.gray50}]}>
      <View style={[styles.flex, {backgroundColor: colors.gray50}]}>
        <CHeader
          total={'Нийтлэл'}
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

export default ArticleDetail;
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
