import {FlatList, View} from 'react-native';
import React from 'react';
import {useSelector} from 'react-redux';
import {styles} from '../../../../themes';
import {moderateScale} from '../../../../common/constants';
import {CHeader} from '../../../../components/common/CHeader';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import ListItemEcology from '../../../../components/ecology-component/list-item';

export default function EcologyScreen() {
  const colors = useSelector(state => state.theme.theme);

  const ItemSeparator = () => <View style={{height: moderateScale(16)}} />;

  const renderList = ({item, index}) => {
    return <ListItemEcology index={index} item={item} />;
  };
  const rendermain = (
    <FlatList
      data={[1, 2, 343, 45]}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderList}
      ItemSeparatorComponent={ItemSeparator}
      //   ListHeaderComponent={renderheader}
      contentContainerStyle={[styles.ph16, styles.pv12]}
    />
  );
  return (
    <CSafeAreaView>
      <CHeader
        total={'Өргөдөл, гомдол'}
        rightIcon={<Filter_lines />}
        onPressRightIcon={handlePressTopHeader}
      />
      <View style={[{backgroundColor: colors.gray50, flex: 1}]}>
        {rendermain}
      </View>
    </CSafeAreaView>
  );
}
