import {StyleSheet, View} from 'react-native';
import React from 'react';
import {Check1} from '../../../assets/svgs';
import {styles} from '../../../themes';
import {moderateScale} from '../../../common/constants';
import {useSelector} from 'react-redux';
import Spacer from '../../../common/spacer';
import CText from '../../common/CText';

const StepBy = () => {
  const colors = useSelector(state => state.theme.theme);

  const RenderLine = (
    <View
      style={[
        localStyles.lineStyle,
        {
          backgroundColor: colors.gray100,
        },
      ]}
    />
  );

  const BottomDesc = (
    <View>
      <View style={[styles.rowSpaceBetween]}>
        <View
          style={[
            localStyles.textStyle,
            {borderColor: colors.primary200, backgroundColor: colors.white},
          ]}>
          <CText fontWeight={'400'} type={'r10'}>
            Хүлээн авсан
          </CText>
        </View>
        <View
          style={[
            localStyles.textStyle,
            {borderColor: colors.primary200, backgroundColor: colors.white},
          ]}>
          <CText fontWeight={'400'} type={'r10'}>
            Шилжүүлсэн
          </CText>
        </View>
        <View
          style={[
            localStyles.textStyle,
            {borderColor: colors.primary200, backgroundColor: colors.white},
          ]}>
          <CText fontWeight={'400'} type={'r10'}>
            Хянаж байгаа
          </CText>
        </View>
        <View
          style={[
            localStyles.textStyle,
            {borderColor: colors.primary200, backgroundColor: colors.white},
          ]}>
          <CText fontWeight={'400'} type={'r10'}>
            Шийдвэрлэсэн
          </CText>
        </View>
      </View>
    </View>
  );
  return (
    <View>
      <Spacer height={8} />
      <View
        style={[
          styles.rowSpaceBetween,
          {paddingHorizontal: moderateScale(30)},
        ]}>
        <Check1 width={16} height={16} />
        {RenderLine}
        <Check1 width={16} height={16} />
        {RenderLine}
        <Check1 width={16} height={16} />
        {RenderLine}
        <Check1 width={16} height={16} />
      </View>
      <Spacer height={8} />
      {BottomDesc}
    </View>
  );
};

export default StepBy;

const localStyles = StyleSheet.create({
  lineStyle: {
    width: moderateScale(48),
    height: moderateScale(2),
    backgroundColor: 'red',
  },
  textStyle: {
    ...styles.pv8,
    borderWidth: moderateScale(1),
    borderRadius: moderateScale(12),
    paddingHorizontal: 6,
  },
});
