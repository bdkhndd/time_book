import {StyleSheet, View} from 'react-native';
import React from 'react';
import {moderateScale} from '../../../common/constants';
import CText from '../../common/CText';
import {styles} from '../../../themes';
import {useSelector} from 'react-redux';
import {Building, MarkerPin, User01} from '../../../assets/svgs';
import Spacer from '../../../common/spacer';

const ComplaintDetailSecond = () => {
  const colors = useSelector(state => state.theme.theme);

  const RenderSections = ({name, icon}) => {
    return (
      <View style={[localStyles.sectionContainer]}>
        <View
          style={[
            localStyles.iconContainer,
            {borderRadius: moderateScale(4), backgroundColor: colors.gray50},
          ]}>
          {icon}
        </View>
        <CText color={colors.gray800} fontWeight={'400'} type={'r12'}>
          {name}
        </CText>
      </View>
    );
  };
  return (
    <View
      style={[
        localStyles.container,
        {
          backgroundColor: colors.white,
        },
      ]}>
      <View>
        <CText color={colors.gray900} type={'m12'}>
          Шийдвэрлэгчийн мэдээлэл
        </CText>
      </View>
      <Spacer height={12} />
      {RenderSections({name: 'Ж. Хосбаяр', icon: <User01 />})}
      <Spacer height={12} />
      {RenderSections({
        name: 'Аймгийн Засаг даргын Тамгын газар',
        icon: <Building />,
      })}
      <Spacer height={12} />
      {RenderSections({
        name: 'Төрийн захиргааны удирдлагын хэлтэс',
        icon: <MarkerPin />,
      })}
    </View>
  );
};

export default ComplaintDetailSecond;

const localStyles = StyleSheet.create({
  container: {
    borderRadius: moderateScale(12),
    ...styles.ph16,
    ...styles.pv12,
  },
  sectionContainer: {
    ...styles.rowStart,
  },
  iconContainer: {
    ...styles.p4,
    ...styles.mr12,
  },
});
