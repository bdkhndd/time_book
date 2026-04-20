import {
  StyleSheet,
  View,
  TouchableOpacity,
  FlatList,
  RefreshControl,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import CText from '../common/CText';
import {styles} from '../../themes';
import {deviceWidth, moderateScale} from '../../common/constants';
import {westScop} from '../../common/test';
import {useSelector} from 'react-redux';
import {Sagittarius} from '../../assets/svgs';
import LinearGradient from 'react-native-linear-gradient';
import Spacer from '../../common/spacer';
import {fToMnNowDate} from '../../utils/formatTime';
import {useGetZurhaiWest} from '../../api/services/horoscope';

const WestHoroscope = () => {
  const colors = useSelector(state => state.theme.theme);
  const [isIndex, setIndex] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const {westzurhai, westzurhaiError, westzurhaiLoading, westzurhaiFetcher} =
    useGetZurhaiWest();

  useEffect(() => {
    if (westzurhai && westzurhai.length > 0) {
      setSelectedItem(mergedZodiacs[0]);
    }
  }, [westzurhai]);

  // handle select function
  const handleSelect = (item, index) => {
    setIndex(index);
    setSelectedItem(prevItem => (prevItem === item ? null : item)); // Toggle selection
  };

  // merge horoscope data function
  const mergedZodiacs = westScop.map(zodiac => {
    const match = westzurhai.find(
      item =>
        item?.Zodiac?.const_key?.trim().toLowerCase() ===
        zodiac.name.trim().toLowerCase(),
    );

    return match ? {...zodiac, detail: match} : zodiac;
  });

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await westzurhaiFetcher();
    } catch (error) {
      console.error('Error refreshing data', error);
    } finally {
      setRefreshing(false);
    }
  };
  const renderItems = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => handleSelect(item, index)}
        style={[
          localStyles.item,
          {
            borderLeftWidth: (index === 0) & moderateScale(1),
            borderColor: colors.gray100,
            backgroundColor: isIndex == index ? colors.gray50 : null,
            borderBottomWidth:
              isIndex == index ? moderateScale(2) : moderateScale(1),
            borderBottomColor: isIndex == index ? colors.primary700 : null,
          },
        ]}>
        <View style={styles.pb8}>
          {isIndex == index ? item.iconActive : item.icon}
        </View>
        <CText
          type={'m12'}
          color={isIndex == index ? colors.primary700 : colors.gray700}>
          {item.name}
        </CText>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[localStyles.container]}>
      <FlatList
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={
          <FlatList
            data={mergedZodiacs}
            renderItem={renderItems}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        }
        ListFooterComponent={
          selectedItem && (
            <View style={[styles.p16]}>
              <View
                style={[
                  localStyles.insideContainer,
                  {borderColor: colors.gray100},
                ]}>
                <View style={styles.rowStart}>
                  <LinearGradient
                    colors={['rgba(17, 17, 240, 1)', 'rgba(98, 127, 255, 1)']}
                    style={localStyles.headerIconContainre}>
                    <Sagittarius width={24} height={24} color="red" />
                  </LinearGradient>
                  <CText
                    fontWeight={'600'}
                    lineHeight={28}
                    type={'s18'}
                    color={colors.gray950}>
                    {selectedItem?.name}
                  </CText>
                </View>
                <CText
                  color={colors.gray500}
                  fontWeight={'400'}
                  lineHeight={20}
                  type={'r14'}>
                  {selectedItem?.value_str}
                </CText>
              </View>
              <Spacer height={16} />
              <>
                {selectedItem?.detail && (
                  <>
                    <View style={[styles.rowSpaceBetween]}>
                      <CText
                        color={colors.gray950}
                        fontWeight={'600'}
                        lineHeight={24}
                        type={'s16'}>
                        {selectedItem?.detail?.West?.const_key}
                      </CText>
                      <CText
                        color={colors.gray500}
                        lineHeight={20}
                        type={'m14'}>
                        {fToMnNowDate(selectedItem?.detail?.start_date)} -{' '}
                        {fToMnNowDate(selectedItem?.detail?.end_date)}
                      </CText>
                    </View>
                    <Spacer height={16} />
                    <CText
                      fontWeight={'400'}
                      color={colors.gray700}
                      lineHeight={20}
                      type={'r14'}>
                      {selectedItem?.detail?.detail}
                    </CText>
                  </>
                )}
              </>
            </View>
          )
        }
      />
    </View>
  );
};

export default WestHoroscope;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
  },
  item: {
    height: moderateScale(72),
    width: deviceWidth / 6,
    ...styles.center,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderRightWidth: 1,
    elevation: 2,
  },
  headerIconContainre: {
    ...styles.p10,
    borderRadius: moderateScale(999),
    width: moderateScale(44),
    height: moderateScale(44),
    ...styles.center,
    ...styles.mr10,
  },
  insideContainer: {
    ...styles.pb16,
    ...styles.rowSpaceBetween,
    borderBottomWidth: moderateScale(1),
  },
});
