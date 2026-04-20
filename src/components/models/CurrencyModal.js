// Library import
import React, {useState} from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {useSelector} from 'react-redux';
import ActionSheet from 'react-native-actions-sheet';

// Local import
import {styles} from '../../themes';
import CText from '../common/CText';
import {LineChart} from 'react-native-chart-kit';
import {deviceWidth, moderateScale} from '../../common/constants';
import {sCurrency64, sCurrencyName} from '../../utils/shortDate';
import {View} from 'react-native';
import {FlatList} from 'react-native';
import {Type1} from '../../common/test';
import {TrendUp} from '../../assets/svgs';

const CurrencyModal = ({SheetRef, onPressConfirm, item}) => {
  const colors = useSelector(state => state.theme.theme);
  const [state, setState] = useState(0);
  const [clickedData, setClickedData] = useState(null);
  const [showMarker, setShowMarker] = useState(false);
  const handPressDate = index => {
    setState(index);
  };
  const handleDataPointClick = data => {
    const {index, value} = data;
    // Update state with clicked data point's information
    setClickedData({index, value});
    setShowMarker(!showMarker);
  };

  const getClickedPosition = () => {
    if (!clickedData) return {left: 0, top: 0};

    // Chart dimensions (replace with your actual chart size)
    const chartWidth = deviceWidth - 32; // Example width of the chart
    const chartHeight = 160; // Example height of the chart

    // Calculate X position based on index and chart width
    const x = (clickedData.index / 6) * chartWidth;

    // Calculate Y position based on value and chart height
    const y = chartHeight - (clickedData.value / 100) * chartHeight;

    return {left: x, top: y};
  };
  const renderFilterItemTimes = ({item, index}) => {
    return (
      <View
        style={[
          styles.pv2,
          {
            width: deviceWidth / 4 - 10,
          },
        ]}>
        <TouchableOpacity
          onPress={() => handPressDate(index)}
          style={[
            styles.pv8,
            styles.center,
            {
              width: deviceWidth / 4 - 10,
              backgroundColor: state === index ? colors.white : colors.gray100,
              borderRadius: state === index ? 6 : 0,
            },
          ]}
          key={item.id}>
          <CText color={colors.gray500} type={'m12'}>
            {item.name}
          </CText>
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <ActionSheet
      ref={SheetRef}
      gestureEnabled={true}
      indicatorStyle={{
        backgroundColor: colors.dark ? colors.dark3 : colors.grayScale3,
        ...styles.actionSheetIndicator,
      }}
      containerStyle={[
        localStyles.actionSheetContainer,
        {backgroundColor: colors.backgroundColor},
      ]}>
      <View style={[styles.center, styles.pt16]}>
        <View>
          {sCurrency64(item?.name)}
          <View
            style={{
              position: 'absolute',
              right: 0,
              bottom: 0,
              backgroundColor: colors.white,
              padding: 5,
              borderRadius: moderateScale(999),
            }}>
            <TrendUp width={16} height={16} />
          </View>
        </View>
        <View style={[styles.rowCenter, styles.pt12, styles.pb20]}>
          <CText
            color={colors.gray950}
            align={'center'}
            lineHeight={24}
            type={'m16'}>
            {sCurrencyName(item?.name)}{' '}
          </CText>
          <CText
            color={colors.gray500}
            align={'center'}
            lineHeight={24}
            type={'m16'}>
            ({item?.name})
          </CText>
        </View>
      </View>
      <FlatList
        data={Type1}
        renderItem={renderFilterItemTimes}
        horizontal
        scrollEnabled={false}
        style={[
          {
            borderRadius: 8,
            backgroundColor: colors.gray100,
            paddingHorizontal: 2,
          },
        ]}
      />
      <View>
        <LineChart
          data={{
            labels: [
              '12.23',
              '12.24',
              '12.25',
              '12.26',
              '12.27',
              '12.28',
              '12.28',
            ],
            datasets: [
              {
                data: [70, 60, 93, 94, 93, 87, 94, 94, 93, 97, 95, 100],
                color: (opacity = 1) => `rgba(52, 199, 89, ${opacity})`, // optional
                strokeWidth: 2.4, // optional
              },
            ],
            // legend: ['Rainy Days'], // optional
          }}
          width={deviceWidth - 32}
          height={160}
          bezier
          fromZero
          onDataPointClick={handleDataPointClick}
          chartConfig={{
            backgroundColor: colors.white,
            backgroundGradientFromOpacity: 0,
            backgroundGradientTo: '#08130D',
            backgroundGradientToOpacity: 0.0,
            color: (opacity = 1) => `rgba(52,199,89, ${opacity})`,
            strokeWidth: 1,
            labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            barPercentage: 0.1,
            useShadowColorFromDataset: false,
            fillShadowGradientFrom: 'rgba(52, 199, 89, 0.24)',
            fillShadowGradientTo: 'rgba(52, 199, 89, 0)',
            fillShadowGradientFromOpacity: 0.5,
            fillShadowGradientToOpacity: 0.0,
            propsForBackgroundLines: {
              stroke: 'transparent', // Makes the background lines invisible
            },
            gridColor: (opacity = 1) => `rgba(0, 0, 0, 0)`, // Makes grid lines invisible
            horizontalLineColor: (opacity = 1) => `rgba(0, 0, 0, 0)`, // Makes horizontal grid lines invisible
            yAxisLabelFontSize: 0,
            propsForDots: {
              r: '0', // Set radius to 0 to remove dots
              opacity: 0, // Alternatively, set opacity to 0
            },
          }}
        />
        {clickedData && (
          <View
            style={[
              localStyles.textContainer,
              {
                left: getClickedPosition().left - 30, // Adjust X position based on calculation
                top: getClickedPosition().top - 30, // Adjust Y position based on calculation
              },
            ]}>
            <View
              style={[
                {
                  backgroundColor: 'rgba(28, 31, 37, 0.64)',
                  borderRadius: moderateScale(999),
                },
              ]}>
              <CText
                style={[styles.ph16, styles.pv6]}
                lineHeight={20}
                color={colors.white}
                type={'s14'}
                fontWeight={'600'}>
                {clickedData.value}₮
              </CText>
            </View>
          </View>
        )}
      </View>
    </ActionSheet>
  );
};

const localStyles = StyleSheet.create({
  actionSheetContainer: {
    ...styles.ph16,
    ...styles.pb50,
  },
  textContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
});

export default CurrencyModal;
