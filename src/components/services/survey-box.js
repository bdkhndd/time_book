import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CText from '../common/CText';
import {styles} from '../../themes';
import {useSelector} from 'react-redux';
import {moderateScale} from '../../common/constants';
import {User04} from '../../assets/svgs';
import Spacer from '../../common/spacer';
import {fToMnNowDate} from '../../utils/formatTime';

const SurveyBox = ({
  survey,
  onPress,
  type = false,
  onPressGetVote,
  onPressVoted,
  // extra boolean bolon style damjuulna
  ...extra
}) => {
  const {created_at, description, response_count} = survey;
  const colors = useSelector(state => state.theme.theme);

  return (
    <TouchableOpacity
      disabled={type}
      onPress={() => onPress(survey)}
      style={[
        localStyles.container,
        type == true && styles.pb24,
        type == true ? styles.mb4 : styles.mb4,
        {
          backgroundColor: colors.white,
          borderRadius: !type && moderateScale(12),
        },
      ]}>
      <View>
        <CText
          color={colors.gray500}
          fontWeight={'400'}
          lineHeight={16}
          type={'r12'}>
          {fToMnNowDate(created_at)}
        </CText>
        <CText
          color={colors.gray950}
          fontWeight={'600'}
          lineHeight={type == true ? 24 : 20}
          type={type == true ? 's15' : 's13'}>
          {description}
        </CText>
      </View>

      <Spacer height={12} />
      <View style={[styles.rowSpaceBetween]}>
        <View style={[styles.rowStart]}>
          <User04 />
          <CText
            style={[styles.pl5]}
            color={colors.gray600}
            fontWeight={'400'}
            lineHeight={16}
            type={'r12'}>
            {response_count} хүн санал өгсөн
          </CText>
        </View>
        {type == false ? (
          survey?.is_answered && survey?.is_answered == true ? (
            <TouchableOpacity
              onPress={() => onPressVoted(survey)}
              style={[localStyles.button, {backgroundColor: colors.green500}]}>
              <CText
                color={colors.white}
                fontWeight={'600'}
                lineHeight={20}
                type={'s14'}>
                Санал өгсөн
              </CText>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => onPressGetVote(survey)}
              style={[
                localStyles.button,
                {backgroundColor: colors.primary700},
              ]}>
              <CText
                color={colors.white}
                fontWeight={'600'}
                lineHeight={20}
                type={'s14'}>
                Санал өгөх
              </CText>
            </TouchableOpacity>
          )
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export default SurveyBox;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
    ...styles.p16,
  },
  button: {
    ...styles.pv6,
    borderRadius: moderateScale(8),
    width: moderateScale(128),
    ...styles.center,
  },
});
