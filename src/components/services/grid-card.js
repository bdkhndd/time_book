import React, {useRef} from 'react';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import CText from '../common/CText';
import {commonColor, styles} from '../../themes';
import {useSelector} from 'react-redux';
import {moderateScale} from '../../common/constants';
import Spacer from '../../common/spacer';
import LinearGradient from 'react-native-linear-gradient';
import {Scissors} from '../../assets/svgs';
import {fToMnNowDate, getMongolianWeekday} from '../../utils/formatTime';
import {Constant} from '../../common/test';
import {LinkActionSheet} from '../models/CModalsSheet';

const GridCard = ({data}) => {
  console.log(data);
  const {
    Link,
    Seat,
    count,
    haircut,
    sun,
    StrongLink,
    day_date,
    day_attributes,
    title,
  } = data;
  const colors = useSelector(state => state.theme.theme);
  const actionSheetRef = useRef(null);

  const onHandleLink = () => {
    actionSheetRef.current?.show();
  };

  return (
    <View
      style={[
        localStyles.card,
        {
          borderColor: colors.gray100,
        },
      ]}>
      {/* Top Section */}
      <Spacer height={20} />
      <View style={[localStyles.row]}>
        <View>
          <View style={[styles.rowStart]}>
            <CText
              lineHeight={20}
              color={colors.orange}
              fontWeight={'600'}
              type={'s14'}>
              {fToMnNowDate(day_date)}
            </CText>
            <CText
              style={styles.mh5}
              color={colors.orange50}
              fontWeight={'400'}
              type={'r12'}>
              •
            </CText>
            <CText
              lineHeight={20}
              color={colors.orange}
              fontWeight={'600'}
              type={'s14'}>
              {getMongolianWeekday(day_date)}
            </CText>
          </View>
          <CText color={colors.gray500} type={'m12'}>
            {count}
          </CText>
        </View>
        <View style={[styles.rowCenter]}>
          {Constant.map((item, itemIndex) => {
            const matchedDay = day_attributes.find(
              day => day?.attribute_id === item?.id,
            );

            return matchedDay ? (
              <LinearGradient
                key={itemIndex}
                colors={item?.bColor}
                style={[
                  localStyles.attributeStyle,
                  {
                    width: moderateScale(item?.text == 'ДБ' ? 30 : 24),
                  },
                ]}>
                {item?.icon ? (
                  item?.icon
                ) : (
                  <CText
                    style={styles.selfCenter}
                    lineHeight={13}
                    type={'b12'}
                    color={colors.white}>
                    {item?.text}
                  </CText>
                )}
              </LinearGradient>
            ) : null;
          })}
        </View>
      </View>
      <Spacer height={10} />

      {/* Middle Section */}
      <View
        style={[
          styles.ph16,
          styles.pv12,
          {borderTopWidth: 1, borderColor: colors.gray100},
        ]}>
        <CText
          color={colors.gray900}
          lineHeight={20}
          fontWeight={'600'}
          type={'s14'}>
          {title}
        </CText>
      </View>

      {/* Divider */}
      <View style={[localStyles.divider, {backgroundColor: colors.gray100}]} />

      {/* Center Section */}
      <View style={[styles.ph16, styles.pv8]}>
        <CText fontWeight={'400'} color={colors.gray400} type={'r12'}>
          Үс засуулбал
        </CText>
        <CText
          lineHeight={20}
          fontWeight={'600'}
          color={colors.gray700}
          type={'s14'}>
          {haircut}
        </CText>
      </View>

      {/* Bottom Grid Section */}
      <View style={[localStyles.bottomGrid, {borderColor: colors.gray100}]}>
        <View style={localStyles.gridItem}>
          <CText fontWeight={'400'} color={colors.gray400} type={'r12'}>
            Барилдлага
          </CText>
          <CText
            lineHeight={20}
            fontWeight={'600'}
            color={colors.gray700}
            type={'s14'}>
            {Link?.const_key}
          </CText>
        </View>
        <View
          style={[
            localStyles.gridItem,
            styles.itemsEnd,
            {borderColor: colors.gray100, borderLeftWidth: 1},
          ]}>
          <CText fontWeight={'400'} color={colors.gray400} type={'r12'}>
            Наран ургах, шингэх
          </CText>
          <CText
            lineHeight={20}
            fontWeight={'600'}
            color={colors.gray700}
            type={'s14'}>
            {sun}
          </CText>
        </View>
      </View>

      <View
        style={[
          localStyles.bottomGrid,
          {borderColor: colors.gray100},
          localStyles.borderTop,
        ]}>
        <TouchableOpacity onPress={onHandleLink} style={[localStyles.gridItem]}>
          <CText fontWeight={'400'} color={colors.gray400} type={'r12'}>
            Шүтэн барилдлага
          </CText>
          <CText
            lineHeight={20}
            fontWeight={'600'}
            color={colors.gray700}
            type={'s14'}>
            {StrongLink?.const_key}
          </CText>
        </TouchableOpacity>
        <View
          style={[
            localStyles.gridItem,
            styles.itemsEnd,
            {borderColor: colors.gray100, borderLeftWidth: 1},
          ]}>
          <CText fontWeight={'400'} color={colors.gray400} type={'r12'}>
            Суудал
          </CText>
          <CText
            lineHeight={20}
            fontWeight={'600'}
            color={colors.gray700}
            type={'s14'}>
            {Seat?.const_key}
          </CText>
        </View>
      </View>

      <LinkActionSheet SheetRef={actionSheetRef} link={StrongLink} />
    </View>
  );
};

const localStyles = StyleSheet.create({
  card: {
    ...styles.mh16,
    ...styles.mt16,
    borderRadius: moderateScale(8),
    borderWidth: moderateScale(1),
  },
  row: {
    ...styles.rowSpaceBetween,
    ...styles.ph16,
  },
  divider: {
    height: 1,
  },
  bottomGrid: {
    flexDirection: 'row',
    borderTopWidth: 1,
  },
  gridItem: {
    flex: 1,
    ...styles.ph16,
    ...styles.pv10,
  },

  borderTop: {
    borderTopWidth: 1,
  },
  iconOrange: {
    ...styles.center,
    borderRadius: 12,
    height: 24,
    width: 24,
  },
  iconRed: {
    backgroundColor: '#FFA500',
    ...styles.center,
    borderRadius: 12,
    height: 24,
    width: 24,
  },
  attributeStyle: {
    ...styles.p6,
    borderRadius: moderateScale(999),
    height: moderateScale(24),
  },
});

export default GridCard;
