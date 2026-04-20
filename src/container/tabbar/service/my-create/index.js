// Library Imports
import {FlatList, View} from 'react-native';
import React from 'react';

// Redux
import {useSelector} from 'react-redux';
import {styles} from '../../../../themes';
import {myCreatedVariable} from '../../../../common/test';
import {moderateScale} from '../../../../common/constants';

//navigation
import {StackNav} from '../../../../navigation/NavigationKeys';

// conponents
import {CHeader} from '../../../../components/common/CHeader';
import CSafeAreaView from '../../../../components/common/CSafeAreaView';
import BoxComponent from '../../../../components/services/my-create/box';

export default function MyCreateScreen({navigation}) {
  const colors = useSelector(state => state.theme.theme);

  // navigation to survey detail questions
  const handlePressBox = () => {
    console.log('pisda');
    // navigation.navigate(StackNav.CreateLiveStock);
  };

  // render survey list items
  const renderList = ({item, index}) => {
    return <BoxComponent index={index} item={item} onPress={handlePressBox} />;
  };

  const ItemSeparator = () => <View style={{height: moderateScale(12)}} />;

  const renderMain = (
    <FlatList
      data={myCreatedVariable}
      contentContainerStyle={[styles.ph16, styles.pt12]}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderList}
      ItemSeparatorComponent={ItemSeparator}
      numColumns={3}
    />
  );
  // rendering main
  return (
    <CSafeAreaView>
      <CHeader total={'Миний үүсгэсэн'} />
      <View style={[styles.flex, {backgroundColor: colors.gray50}]}>
        {renderMain}
      </View>
    </CSafeAreaView>
  );
}
