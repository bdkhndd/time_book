import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {styles} from '../../themes';
import {moderateScale} from '../../common/constants';
import {useSelector} from 'react-redux';
import CDivider from '../common/CDivider';
import Spacer from '../../common/spacer';

const JobBottom = ({data}) => {
  const colors = useSelector(state => state.theme.theme);
  const {description} = data;

  const renderJson = ({item, index, lastIndex}) => {
    return (
      <View
        style={[
          styles.rowSpaceBetween,
          styles.pv12,
          index !== lastIndex && {
            borderBottomWidth: moderateScale(1),
            borderBottomColor: colors.gray100,
          },
        ]}>
        <CText
          lineHeight={20}
          color={colors.gray700}
          fontWeight={'400'}
          type={'r14'}>
          {item[0]}
        </CText>
        <CText
          lineHeight={20}
          color={colors.gray900}
          fontWeight={'600'}
          type={'s14'}>
          {item[1]}
        </CText>
      </View>
    );
  };

  const renderJsonaa = detail_json => {
    if (!detail_json) {
      return null;
    }

    let jsonData;
    try {
      jsonData = JSON.parse(detail_json);
    } catch (error) {
      return <CText>Invalid data format</CText>;
    }

    const dataArray = Object.entries(jsonData);
    return (
      <View style={[localStyles.container, {backgroundColor: colors.white}]}>
        <View style={[styles.ph16, styles.pv12]}>
          <CText fontWeight={'600'} color={colors.gray950} type={'s12'}>
            Ажлын байрны тайлбар
          </CText>
        </View>
        <CDivider vertical={false} />
        <View style={[styles.ph16, styles.pb16]}>
          <FlatList
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={[styles.p16]}
            data={dataArray}
            renderItem={({item, index}) =>
              renderJson({item, index, lastIndex: dataArray.length - 1})
            }
          />
        </View>
      </View>
    );
  };
  return (
    <>
      {data?.detail_json && renderJsonaa(data?.detail_json)}
      <Spacer height={16} />
      <View style={[localStyles.container, {backgroundColor: colors.white}]}>
        <View style={[styles.ph16, styles.pv12]}>
          <CText fontWeight={'600'} color={colors.gray950} type={'s12'}>
            Дэлгэрэнгүй мэдээлэл
          </CText>
        </View>
        <CDivider vertical={false} />
        <View style={[styles.p16]}>
          <CText
            fontWeight={'400'}
            color={colors.gray700}
            lineHeight={20}
            type={'r14'}>
            {description}
          </CText>
        </View>
      </View>
    </>
  );
};

export default JobBottom;

const localStyles = StyleSheet.create({
  container: {
    borderRadius: moderateScale(16),
  },
  profileImagesStyle: {
    height: moderateScale(64),
    borderRadius: moderateScale(8),
    width: moderateScale(64),
    borderWidth: moderateScale(1),
  },
});
