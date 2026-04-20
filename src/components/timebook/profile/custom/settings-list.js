import {TouchableOpacity, View, FlatList} from 'react-native';
import React from 'react';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import CText from '../../../common/CText';
import {styles} from '../../../../themes';
import Spacer from '../../../../common/spacer';
import {Settings} from '../../../../common/test';

const SettingsList = () => {
  const navigation = useNavigation();
  const colors = useSelector(state => state.theme.theme);

  const renderItems = ({item, index}) => {
    const {name, icon, rightIcon} = item;

    return (
      <>
        <TouchableOpacity
          key={index}
          //   onPress={() => handlePressItems(item)}
          style={[styles.rowSpaceBetween]}>
          <View style={[styles.rowStart]}>
            {icon}
            <View style={[styles.pl8]}>
              <CText color={colors.gray950} fontWeight={'400'} type={'r14'}>
                {name}
              </CText>
            </View>
          </View>
          {rightIcon}
        </TouchableOpacity>
      </>
    );
  };
  const ItemSeparator = () => <View style={{height: 12}} />;

  return (
    <>
      <FlatList
        data={Settings}
        renderItem={renderItems}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={
          <>
            <CText color={colors.gray950} type={'m16'}>
              Тохиргоо
            </CText>
            <Spacer height={8} />
          </>
        }
      />
    </>
  );
};

export default SettingsList;
