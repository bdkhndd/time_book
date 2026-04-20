import React from 'react';
import CText from '../../../common/CText';
import ServicesCard from '../../cards/home/services-card';
import {useSelector} from 'react-redux';
import Spacer from '../../../../common/spacer';

const RecentService = () => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <>
      <CText type={'m16'} color={colors.gray950}>
        Сүүлд авсан үйлчилгээ
      </CText>
      <Spacer height={8} />
      <ServicesCard />
    </>
  );
};

export default RecentService;
