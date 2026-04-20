import {Linking, StyleSheet, View} from 'react-native';
import React from 'react';
import {styles} from '../../themes';
import RenderHTML from 'react-native-render-html';
import {deviceWidth} from '../../common/constants';
import CustomButton from '../common/CustomButton';
import {useSelector} from 'react-redux';
import Spacer from '../../common/spacer';
import {Message02, PhoneCall} from '../../assets/svgs';
import UserSection from './user-section';

const DetailContact = ({data}) => {
  const colors = useSelector(state => state.theme.theme);

  const {description, phone_number} = data;

  const safeHtml =
    typeof description === 'string'
      ? description
      : '<p>No description available.</p>';

  const makeCall = phoneNumber => {
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url).catch(err => console.error('Error:', err));
  };
  return (
    <View style={[localStyles.container, {backgroundColor: colors.white}]}>
      <RenderHTML contentWidth={deviceWidth} source={{html: safeHtml}} />
      <Spacer height={24} />
      <UserSection user_data={data?.Customer} />
      <Spacer height={24} />
      <CustomButton
        title={'Утас руу залгах'}
        style={[styles.ml10]}
        type={'s14'}
        fontWeight={'600'}
        frontIcon={<PhoneCall />}
        lineHeight={20}
        textColor={colors.white}
        backgroundColor={colors.primary700}
        onPressButton={makeCall(phone_number)}
      />
      <Spacer height={8} />
      <CustomButton
        frontIcon={<Message02 />}
        title={'Эзэнтэй чатлах '}
        style={[styles.ml10]}
        type={'s14'}
        fontWeight={'600'}
        lineHeight={20}
      />
    </View>
  );
};

export default DetailContact;

const localStyles = StyleSheet.create({
  container: {
    ...styles.flex,
    ...styles.ph16,
    ...styles.pv25,
  },
});
