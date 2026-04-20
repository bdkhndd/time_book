import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';
import CSafeAreaView from '../../components/common/CSafeAreaView';
import CHeader from '../../components/common/CHeader';
import {commonColor, styles} from '../../themes';
import CText from '../../components/common/CText';
import {fToMnNowNotif} from '../../utils/formatTime';

export default function NotificationDetail({navigation, route}) {
  const {title, body, created_at} = route?.params;
  const formattedTime = fToMnNowNotif(created_at);

  return (
    <CSafeAreaView
      style={[localStyles.root, {backgroundColor: commonColor.white}]}>
      <CHeader total={'Мэдэгдэл'} />

      <FlatList
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={[styles.p16]}>
            <CText
              style={styles.pb10}
              color={commonColor.grayScale500}
              type={'r12'}>
              {formattedTime}
            </CText>
            <CText align={'center'} color={commonColor.grayScale9} type={'m14'}>
              {title}
            </CText>
            <CText
              style={localStyles.body}
              color={commonColor.grayScale700}
              type={'r14'}>
              {body}
            </CText>
          </View>
        }
      />
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
  body: {
    ...styles.pt10,
  },
});
