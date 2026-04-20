// Library Imports
import {FlatList, RefreshControl, View} from 'react-native';
import React, {useState} from 'react';

// Redux
import {styles} from '../../../themes';
import {useSelector} from 'react-redux';

//components
import {AppBarCustom} from '../../../components/common/CHeader';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import OrderCard from '../../../components/timebook/order/cards/order-card';

export default function ServiceTab({navigation}) {
  const colors = useSelector(state => state.theme.theme);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
    } catch (error) {
      setRefreshing(false);
      return error;
    } finally {
      setRefreshing(false);
    }
  };

  // render items ---------------------------------------
  const renderItem = () => {
    return <OrderCard />;
  };
  const ItemSeparator = () => <View style={{height: 16}} />;

  const renderScreen = (
    <>
      <FlatList
        data={[1, 2]}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        ItemSeparatorComponent={ItemSeparator}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.ph24, styles.pt10]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </>
  );

  // render screen ------------------------------
  return (
    <CSafeAreaView style={[{backgroundColor: colors.white}]}>
      <AppBarCustom
        headername={'Миний захиалга'}
        leftIcon={false}
        type="main"
      />

      <View style={[styles.flex, {backgroundColor: colors.white}]}>
        {renderScreen}
      </View>
    </CSafeAreaView>
  );
}
