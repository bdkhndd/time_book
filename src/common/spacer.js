import {View} from 'react-native';
import React from 'react';
import {moderateScale} from './constants';

const Spacer = ({height}) => {
  return <View style={[{height: moderateScale(height) || moderateScale(5)}]} />;
};

export default Spacer;
