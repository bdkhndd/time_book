import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {styles} from '../../themes';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import CText from '../common/CText';

const SelectFile = ({icon, id, type, name, onFile, vertical = true}) => {
  const handlePressIcons = () => {
    console.log(`click item ${type}`);
    try {
      if (type == 'photo') {
        launchImageLibrary({mediaType: type, selectionLimit: 10}, response => {
          if (response.didCancel) {
            console.log('User cancelled image picker');
          } else if (response.error) {
            console.log('ImagePicker Error: ', response.error);
          } else {
            const uris = response.assets.map(asset => asset.uri);
            console.log('Selected images:', uris);

            onFile(uris);
          }
        });
      } else if (type == 'camera') {
        // Open the camera
        launchCamera({mediaType: 'photo'}, response => {
          if (response.didCancel) {
            console.log('User cancelled camera');
          } else if (response.error) {
            console.log('Camera Error: ', response.error);
          } else {
            const uri = response.assets[0].uri;
            onFile(uri);
          }
        });
      }
    } catch (error) {
      return error;
    }
  };
  return (
    <>
      {vertical == true ? (
        <TouchableOpacity
          onPress={handlePressIcons}
          key={id}
          style={[styles.rowStart]}>
          <View style={[styles.pr12]}>{icon}</View>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={handlePressIcons}
          key={id}
          style={[styles.rowStart, styles.mb10]}>
          <View style={[styles.pr12]}>{icon}</View>
          <CText fontWeight={'600'} lineHeight={24} type={'s14'}>
            {name}
          </CText>
        </TouchableOpacity>
      )}
    </>
  );
};

export default SelectFile;

const localStyles = StyleSheet.create({});
