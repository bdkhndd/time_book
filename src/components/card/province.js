import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import CText from '../common/CText';
import {moderateScale} from '../../common/constants';
import {styles} from '../../themes';
import {useSelector} from 'react-redux';

const Province = ({address, closeDropDown, provinceInfo}) => {
  const colors = useSelector(state => state.theme.theme);
  const [currentData, setCurrent] = useState(address);
  const [selectedAimag, setSelectedAimag] = useState(null); // Store the selected Aimag
  const [selectedSum, setSelectedSum] = useState(null);
  const [checkHoroo, setCheckHoroo] = useState(false);
  const handlePressProvince = item => {
    setCurrent(item?.Sums);
    setSelectedAimag(item);
    setSelectedSum(null);
  };
  const handlePressSum = sum => {
    setSelectedSum(sum); // Store selected sum
    setCurrent(sum?.Horoos);
    setCheckHoroo(true);
  };

  const handlePressHoroo = horoo => {
    closeDropDown(false);
    provinceInfo({
      aimag_id: selectedAimag?.id,
      sum_id: selectedSum?.id,
      horoo_id: horoo?.id,
      aimag_name: selectedAimag?.aimag_name,
      sum_name: selectedSum?.sum_name,
      horoo_name: horoo?.horoo_name,
    });
    setCheckHoroo(false);
    setSelectedAimag(null);
    setSelectedSum(null);
  };
  const renderAimag = ({item}) => {
    const {aimag_name, Sums} = item;
    return (
      <TouchableOpacity
        onPress={() => handlePressProvince(item)}
        style={[
          localStyles.itemStyles,
          {
            borderColor: colors.gray200,
          },
        ]}>
        <CText>{aimag_name} </CText>
      </TouchableOpacity>
    );
  };
  const renderSum = ({item}) => {
    const {sum_name} = item;
    return (
      <TouchableOpacity
        onPress={() => handlePressSum(item)}
        style={[
          localStyles.itemStyles,
          {
            borderColor: colors.gray200,
          },
        ]}>
        <CText>{sum_name} </CText>
      </TouchableOpacity>
    );
  };
  const renderHoroo = ({item}) => {
    const {horoo_name} = item;
    return (
      <TouchableOpacity
        onPress={() => handlePressHoroo(item)}
        style={[
          localStyles.itemStyles,
          {
            borderColor: colors.gray200,
          },
        ]}>
        <CText>{horoo_name} </CText>
      </TouchableOpacity>
    );
  };
  return (
    <View
      style={[
        localStyles.aimagselectableContainer,
        {
          borderColor: colors.gray200,
        },
      ]}>
      {!selectedSum && selectedAimag ? (
        <FlatList
          keyExtractor={(item, index) => index.toString()}
          data={currentData}
          renderItem={renderSum}
        />
      ) : (
        <FlatList
          keyExtractor={(item, index) => index.toString()}
          data={currentData}
          renderItem={checkHoroo === true ? renderHoroo : renderAimag}
        />
      )}
    </View>
  );
};

export default Province;

const localStyles = StyleSheet.create({
  selectAimag: {
    borderWidth: moderateScale(1),
    borderRadius: moderateScale(8),
    ...styles.ph15,
    height: 48,
    ...styles.rowSpaceBetween,
  },
  itemStyles: {
    height: 40,
    borderBottomWidth: moderateScale(1),
    ...styles.rowSpaceBetween,
  },
  aimagselectableContainer: {
    borderWidth: moderateScale(1),
    borderRadius: moderateScale(8),
    ...styles.ph15,
    ...styles.mb40,
    overflow: 'hidden',
  },
  flatList: {
    flexGrow: 0, // Prevent FlatList from expanding beyond its parent
  },
});
