import {TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import CText from './CText';
import {Refresh} from '../../assets/svgs';
import {styles} from '../../themes';
import {useSelector} from 'react-redux';
import Spacer from '../../common/spacer';

const ResendCodeTimer = ({onResend}) => {
  const colors = useSelector(state => state.theme.theme);
  const [timeLeft, setTimeLeft] = useState(120);

  useEffect(() => {
    if (timeLeft === 0) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  const handleResend = () => {
    onResend();
    setTimeLeft(120);
  };
  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <Spacer height={24} />
      <View style={[styles.rowStart]}>
        {timeLeft > 0 ? (
          <View style={[styles.rowStart]}>
            <Refresh />
            <CText
              color={colors.primary700}
              type={'s14'}
              style={[styles.ml5]}
              fontWeight={'600'}
              lineHeight={20}>
              {formatTime()} Дахин код авах
            </CText>
          </View>
        ) : (
          <TouchableOpacity onPress={handleResend} style={[styles.rowStart]}>
            <Refresh />
            <CText
              style={[styles.ml5]}
              color={colors.primary700}
              type={'s14'}
              fontWeight={'600'}
              lineHeight={20}>
              Дахин код авах
            </CText>
          </TouchableOpacity>
        )}
      </View>
    </>
  );
};

export default ResendCodeTimer;
