import React from 'react';
import {View, FlatList} from 'react-native';
import {useSelector} from 'react-redux';
import {styles} from '../../themes';
import CText from '../common/CText';
import Spacer from '../../common/spacer';
import {useGetWeatherGov} from '../../api/services/weather-api';
import RenderHTML from 'react-native-render-html';
import {deviceWidth} from '../../common/constants';

const HerderSlider = () => {
  const colors = useSelector(state => state.theme.theme);

  const {gov, govLoading, govEmpty} = useGetWeatherGov();
  console.log(gov);

  const filtered = gov?.contents?.filter(item => {
    return item?.title === '10 хоногийн урьдчилсан төлөв';
  });

  const renderPage = (
    <FlatList
      showsHorizontalScrollIndicator={false}
      ListHeaderComponent={
        <>
          {filtered?.length > 0 && filtered[0]?.content ? (
            <RenderHTML
              contentWidth={deviceWidth}
              source={{html: filtered[0].content}}
            />
          ) : (
            <CText>Мэдээлэл байхгүй байна.</CText>
          )}
        </>
      }
    />
  );
  return (
    <View style={[styles.flex, {borderColor: colors.gray100}]}>
      <View style={[styles.ph16]}>
        <CText
          color={colors.gray950}
          lineHeight={24}
          fontWeight={'600'}
          type={'s16'}>
          10 хоногийн урьдчилсан мэдээ
        </CText>
        <Spacer height={12} />
        {!govEmpty && govLoading === false && renderPage}
      </View>
    </View>
  );
};

export default HerderSlider;
