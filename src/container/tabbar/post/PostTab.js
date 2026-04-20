// Library Imports
import {FlatList, View} from 'react-native';
import React from 'react';

// General usage imports
import {useSelector} from 'react-redux';
import {styles} from '../../../themes';
import CSafeAreaView from '../../../components/common/CSafeAreaView';

// styles and svgs
import CText from '../../../components/common/CText';
import {AppBarCustom} from '../../../components/common/CHeader';
import ServicesCard from '../../../components/timebook/cards/home/services-card';
import Spacer from '../../../common/spacer';

// rendering main return ----------------------------------------------------------------------------
export default function PostTab({navigation}) {
  const colors = useSelector(state => state.theme.theme);

  // render cards on screen
  const renderCard = () => {
    return <ServicesCard />;
  };
  const ItemSeparator = () => <View style={{height: 16}} />;

  const renderPosts = (
    <FlatList
      style={{backgroundColor: colors.white}}
      data={[1, 2, 3]}
      renderItem={renderCard}
      keyExtractor={(item, index) => index.toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.ph24, styles.pt16]}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={
        <>
          <CText color={colors.gray950} type={'m16'}>
            Үйлчилгээний байгууллага
          </CText>
          <Spacer height={12} />
        </>
      }
    />
  );

  return (
    <CSafeAreaView style={[styles.flex, {backgroundColor: colors.white}]}>
      <AppBarCustom headername={'Хадгалсан'} leftIcon={false} type="main" />
      {renderPosts}
    </CSafeAreaView>
  );
}
