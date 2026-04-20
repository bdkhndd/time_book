import {StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import CText from '../common/CText';

const ListItemEcology = ({item, index, onPress}) => {
  return (
    <TouchableOpacity key={index}>
      <CText>asdsadsadsadadas</CText>
    </TouchableOpacity>
  );
};

export default ListItemEcology;

const localStyles = StyleSheet.create({
  container: {},
});
