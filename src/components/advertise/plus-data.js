import {StyleSheet, View} from 'react-native';
import React from 'react';
import {FlatList} from 'react-native';
import CText from '../common/CText';
import {moderateScale} from '../../common/constants';
import {styles} from '../../themes';
import {useSelector} from 'react-redux';

const PlusData = ({data}) => {
  const colors = useSelector(state => state.theme.theme);
  const jsonData = JSON.parse(data);

  const dataArray = Object.entries(jsonData); // Convert JSON object to an array

  const renderJson = ({item, index}) => {
    return (
      <View style={[localStyles.listStyle, {borderColor: colors.gray100}]}>
        <View style={[{flex: 1}]}>
          <CText
            color={colors.gray600}
            lineHeight={20}
            fontWeight={'400'}
            type={'r14'}>
            {item[0]}
          </CText>
        </View>
        <View style={[{flex: 1}, styles.rowEnd]}>
          <CText
            align={'right'}
            color={colors.gray950}
            lineHeight={20}
            fontWeight={'600'}
            type={'s14'}>
            {item[1]}
          </CText>
        </View>
      </View>
    );
  };
  return (
    <View style={[styles.ph16, {backgroundColor: colors.white}]}>
      <FlatList
        keyExtractor={(item, index) => index.toString()}
        data={dataArray}
        renderItem={renderJson}
      />
    </View>
  );
};

export default PlusData;

const localStyles = StyleSheet.create({
  listStyle: {
    borderBottomWidth: moderateScale(1),
    ...styles.rowSpaceBetween,
    ...styles.pv12,
  },
});
