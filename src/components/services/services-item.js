import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {useSelector} from 'react-redux';
import {styles} from '../../themes';
import {ChevronRight} from '../../assets/svgs';
import {moderateScale} from '../../common/constants';
import {sServices} from '../../utils/shortDate';

const ServicesItem = ({name, onPressItem, service_type}) => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <>
      <TouchableOpacity
        onPress={onPressItem}
        style={[localStyles.listItemStyle, {backgroundColor: colors.white}]}>
        <View style={[styles.rowStart, styles.flex, localStyles.insideStyle]}>
          {sServices(service_type, true)}
          <View style={[{paddingHorizontal: 8}]}>
            <CText
              numberOfLines={1}
              lineHeight={20}
              fontWeight={'600'}
              type={'s14'}
              color={colors.gray950}>
              {name}
            </CText>
          </View>
        </View>
        <View style={[{width: 40, height: 40}, styles.center]}>
          <ChevronRight width={20} height={20} />
        </View>
      </TouchableOpacity>
    </>
  );
};

export default ServicesItem;

const localStyles = StyleSheet.create({
  listItemStyle: {
    ...styles.rowSpaceBetween,
    borderRadius: moderateScale(8),
    ...styles.ph12,
    ...styles.mh16,
  },
  insideStyle: {
    ...styles.pv8,
  },
});
