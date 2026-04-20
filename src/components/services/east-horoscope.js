import {StyleSheet, View, TouchableOpacity, FlatList} from 'react-native';
import React, {useEffect, useState} from 'react';
import CText from '../common/CText';
import {styles} from '../../themes';
import {deviceWidth, moderateScale} from '../../common/constants';
import {eastScop1} from '../../common/test';
import {useSelector} from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import Spacer from '../../common/spacer';
import {sIconSet} from '../../utils/shortDate';
import {useGetEastZurhai} from '../../api/services/horoscope';
import RenderHTML from 'react-native-render-html';

const EastHoroscope = () => {
  const colors = useSelector(state => state.theme.theme);
  const [state, setState] = useState();
  const [select, isSelect] = useState({
    id: 72,
    data: null,
  });

  const {east, eastError, eastLoading, eastFetcher} = useGetEastZurhai();

  useEffect(() => {
    const eastMap = {};
    let year72Data = null;
    east?.forEach(item => {
      eastMap[item.year_id] = item;
      if (item?.year_id === 72) {
        year72Data = item; // Store the data for year_id 72
      }
    });

    const mergedData = eastScop1.map(item => {
      return {
        ...item,
        data: eastMap[item.id] || null,
      };
    });
    setState(mergedData);
    isSelect(prevState => ({
      ...prevState,
      data: year72Data, // Set the new id value
    }));
  }, [east]);

  const handleSelect = (id, data) => {
    isSelect({id, data});
  };

  const safeHtml =
    typeof select?.data?.detail === 'string' ? select?.data?.detail : '';

  const renderItems = ({item, index}) => {
    const {name, iconActive, icon, id, data} = item;

    return (
      <TouchableOpacity
        onPress={() => handleSelect(id, data)}
        style={[
          localStyles.item,
          {
            borderLeftWidth: (index === 0) & moderateScale(1),
            borderColor: colors.gray100,
            borderBottomWidth:
              select?.id === id ? moderateScale(2) : moderateScale(1),
            borderBottomColor: select?.id === id ? colors.primary700 : null,
          },
        ]}>
        <View style={styles.pb8}>{select?.id === id ? iconActive : icon}</View>
        <CText
          type={'m12'}
          color={select?.id === id ? colors.primary700 : colors.gray700}>
          {name}
        </CText>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[localStyles.container]}>
      {eastLoading == false && !eastError && (
        <FlatList
          ListHeaderComponent={
            <FlatList
              data={state}
              renderItem={renderItems}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
            />
          }
          ListFooterComponent={
            <>
              {select?.data && (
                <View style={[styles.p16]}>
                  <View
                    style={[
                      localStyles.insideContainer,
                      {borderColor: colors.gray100},
                    ]}>
                    <View style={styles.rowStart}>
                      <LinearGradient
                        colors={[
                          'rgba(17, 17, 240, 1)',
                          'rgba(98, 127, 255, 1)',
                        ]}
                        style={localStyles.headerIconContainre}>
                        {sIconSet(select?.id)}
                      </LinearGradient>
                      <CText
                        fontWeight={'600'}
                        lineHeight={28}
                        type={'s18'}
                        color={colors.gray950}>
                        Ерөнхий шинж
                      </CText>
                    </View>
                    <CText
                      color={colors.gray500}
                      fontWeight={'400'}
                      lineHeight={20}
                      type={'r14'}>
                      {select?.data?.Year?.const_key} жилтэн
                    </CText>
                  </View>
                  <Spacer height={16} />

                  <RenderHTML
                    contentWidth={deviceWidth}
                    source={{html: safeHtml}}
                  />
                </View>
              )}
            </>
          }
        />
      )}
    </View>
  );
};

export default EastHoroscope;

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
