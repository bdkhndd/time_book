// Library Imports
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';

// style and reduxs
import CHeader from '../../../components/common/CHeader';
import {commonColor, styles} from '../../../themes';
import CText from '../../../components/common/CText';
import {moderateScale} from '../../../common/constants';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {Social, Social1, aimag, group} from '../../../common/test';

// custom imports

// rendering main return ----------------------------------------------------------------------------
export default function Contact({navigation}) {
  const [activeTab, setActiveTab] = useState('image');
  const equalToImage = activeTab === 'image';
  const equalToVideo = activeTab === 'video';

  const handleTabPress = tab => {
    setActiveTab(tab);
  };

  const renderItem = ({item, index}) => {
    return (
      <View key={index} style={[styles.flexRow, styles.pb16]}>
        <View style={{flex: 0.4}}>
          <CText color={commonColor.grayScale700} type={'r14'}>
            {item?.name}
          </CText>
        </View>
        <View style={[styles.flex, styles.itemsEnd]}>
          <CText align={'right'} color={commonColor.grayScale9} type={'m14'}>
            {item?.status}
          </CText>
        </View>
      </View>
    );
  };
  return (
    <CSafeAreaView
      style={[localStyles.root, {backgroundColor: commonColor.white}]}>
      <CHeader total={'Холбоо барих'} />
      <View style={[localStyles.topContainer]}>
        <TouchableOpacity
          onPress={() => handleTabPress('image')}
          style={[
            localStyles.topButtonActive,
            equalToImage && localStyles.activeTab,
          ]}>
          <CText
            color={
              equalToImage ? commonColor.green500 : commonColor.grayScale700
            }
            style={styles.pl5}>
            Төслийн баг
          </CText>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleTabPress('video')}
          style={[
            localStyles.topButtonActive,
            equalToVideo && localStyles.activeTab,
          ]}>
          <CText
            color={
              equalToVideo ? commonColor.green500 : commonColor.grayScale700
            }
            style={styles.pl5}>
            Аймаг
          </CText>
        </TouchableOpacity>
      </View>
      {equalToImage && (
        <FlatList
          data={group}
          renderItem={renderItem}
          style={[styles.p16]}
          ListFooterComponent={
            <>
              <FlatList
                horizontal
                data={Social}
                renderItem={({item}) => (
                  <TouchableOpacity style={localStyles.social}>
                    {item?.icon}
                  </TouchableOpacity>
                )}
                style={styles.selfEnd}
                keyExtractor={(item, index) => index.toString()}
              />
            </>
          }
        />
      )}
      {equalToVideo && (
        <FlatList
          data={aimag}
          renderItem={renderItem}
          style={[styles.p16]}
          ListFooterComponent={
            <>
              <FlatList
                horizontal
                data={Social1}
                renderItem={({item}) => (
                  <TouchableOpacity style={localStyles.social}>
                    {item?.icon}
                  </TouchableOpacity>
                )}
                style={styles.selfEnd}
                keyExtractor={(item, index) => index.toString()}
              />
            </>
          }
        />
      )}
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },

  social: {
    borderRadius: moderateScale(999),
    borderWidth: moderateScale(1),
    ...styles.p12,
    ...styles.ml10,
    borderColor: commonColor.grayScale200,
  },
  topContainer: {
    ...styles.rowSpaceBetween,
    borderWidth: moderateScale(1),
    borderColor: commonColor.grayScale1,
  },

  topButtonActive: {
    ...styles.flexCenter,
    ...styles.rowCenter,
    ...styles.pv10,
    borderRightColor: commonColor.red50,
    borderRightWidth: moderateScale(1),
    backgroundColor: commonColor.grayScale50,
  },

  activeTab: {
    ...styles.flexCenter,
    ...styles.rowCenter,
    ...styles.pv10,
    backgroundColor: commonColor.white,
  },
});
