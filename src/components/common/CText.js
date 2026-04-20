import React from 'react';
import {Text} from 'react-native';
import {useSelector} from 'react-redux';
import Typography from '../../themes/typography';
import {moderateScale} from '../../common/constants';

//Text Component
const CText = ({
  type,
  style,
  align,
  color,
  lineBreakMode,
  children,
  lineHeight,
  fontWeight,
  ...props
}) => {
  const colors = useSelector(state => state.theme.theme);

  const fontWeights = () => {
    switch (type.charAt(0).toUpperCase()) {
      case 'R':
        return Typography.fontWeights.Regular;
      case 'M':
        return Typography.fontWeights.Medium;
      case 'S':
        return Typography.fontWeights.SemiBold;
      case 'B':
        return Typography.fontWeights.Bold;
    }
  };

  const fontSize = () => {
    switch (type.slice(1)) {
      case '1':
        return Typography.fontSizes.f1;
      case '2':
        return Typography.fontSizes.f2;
      case '3':
        return Typography.fontSizes.f3;
      case '5':
        return Typography.fontSizes.f5;
      case '8':
        return Typography.fontSizes.f8;
      case '10':
        return Typography.fontSizes.f10;
      case '11':
        return Typography.fontSizes.f11;
      case '12':
        return Typography.fontSizes.f12;
      case '13':
        return Typography.fontSizes.f13;
      case '14':
        return Typography.fontSizes.f14;
      case '16':
        return Typography.fontSizes.f16;
      case '15':
        return Typography.fontSizes.f15;
      case '17':
        return Typography.fontSizes.f17;
      case '18':
        return Typography.fontSizes.f18;
      case '20':
        return Typography.fontSizes.f20;
      case '22':
        return Typography.fontSizes.f22;
      case '24':
        return Typography.fontSizes.f24;
      case '26':
        return Typography.fontSizes.f26;
      case '28':
        return Typography.fontSizes.f28;
      case '30':
        return Typography.fontSizes.f30;
      case '32':
        return Typography.fontSizes.f32;
      case '34':
        return Typography.fontSizes.f34;
      case '35':
        return Typography.fontSizes.f35;
      case '36':
        return Typography.fontSizes.f36;
      case '40':
        return Typography.fontSizes.f40;
      case '46':
        return Typography.fontSizes.f46;
      case '66':
        return Typography.fontSizes.f66;
      default:
        return Typography.fontSizes.f14;
    }
  };

  return (
    <Text
      style={[
        {
          lineHeight: lineHeight
            ? moderateScale(lineHeight)
            : moderateScale(16),
        },
        {
          fontWeight: fontWeight ? fontWeight : '500',
        },

        lineBreakMode && lineBreakMode,
        type && {...fontWeights(), ...fontSize()},
        {color: color ? color : colors.textColor},
        align && {textAlign: align},
        style,
      ]}
      {...props}>
      {children}
    </Text>
  );
};

export default React.memo(CText);
