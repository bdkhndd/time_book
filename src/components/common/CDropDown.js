import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import {moderateScale} from '../../common/constants';
import CText from './CText';
import Spacer from '../../common/spacer';
import {commonColor} from '../../themes';
import {useSelector} from 'react-redux';

const CustomDropDown = ({
  items = [],
  value,
  setValue,
  placeholder = 'Сонгох',
  style,
  containerStyle,
  zIndex = 1000,
  label,
}) => {
  const colors = useSelector(state => state.theme.theme);
  const [open, setOpen] = useState(false);

  return (
    <View>
      <CText
        lineHeight={20}
        fontWeight={'400'}
        align={'start'}
        color={colors.gray500}
        type={'r14'}>
        {label}
      </CText>
      <Spacer height={6} />
      <DropDownPicker
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        placeholder={placeholder}
        style={[style || localStyles.sectionStyle]}
        containerStyle={containerStyle || localStyles.container}
        zIndex={zIndex}
      />
    </View>
  );
};

export default CustomDropDown;

const localStyles = StyleSheet.create({
  container: {
    // height: moderateScale(48),
  },
  sectionStyle: {
    backgroundColor: 'white',
    borderWidth: moderateScale(1.28),
    borderColor: commonColor.gray200,
    borderRadius: 8,
  },
});
