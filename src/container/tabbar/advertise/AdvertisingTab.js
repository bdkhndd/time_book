// Library Imports
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';

// Redux
import {commonColor, styles} from '../../../themes';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import TopHeader from '../../../components/common/TopHeader';
import CustomButton from '../../../components/common/CustomButton';
import {Filter_lines, PlusCircle, SearchLg} from '../../../assets/svgs';
import {getHeight, moderateScale} from '../../../common/constants';
import {useSelector} from 'react-redux';
import CategoryCard from '../../../components/advertise/category-card';
import Spacer from '../../../common/spacer';
import {useGetCategory, useGetPostList} from '../../../api/bazaar';
import Carousel from '../../../components/advertise/carousel';
import {StackNav} from '../../../navigation/NavigationKeys';

export default function AdvertisingTab({navigation}) {
  const colors = useSelector(state => state.theme.theme);
  const {category, categoryEmpty, categoryFetcher} = useGetCategory();
  const {post, postError, postLoading} = useGetPostList();
  console.log(post);
  console.log(postError);

  const handlePressCategory = id => {
    navigation.navigate(StackNav.CategoryList, id);
  };

  // render top category section's card
  const renderCategory = ({item, index}) => {
    return (
      <CategoryCard index={index} data={item} onPress={handlePressCategory} />
    );
  };

  const categoryFunction = () => {
    return (
      <>
        {SearchForm}
        <Spacer height={16} />
        <FlatList
          data={category}
          renderItem={renderCategory}
          keyExtractor={(item, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
          horizontal
        />
      </>
    );
  };

  const SearchForm = (
    <View
      style={[
        localStyles.searchFormStyleContainer,
        {backgroundColor: colors.white},
      ]}>
      <View style={[styles.flex, styles.pr8]}>
        <CustomButton
          frontIcon={<PlusCircle />}
          type={'s16'}
          title={'Зар нэмэх'}
          fontWeight={'600'}
          lineHeight={20}
          containerStyle={localStyles.addButton}
          textColor={colors.gray900}
          style={styles.ml10}
        />
      </View>
      <TouchableOpacity
        style={[
          localStyles.buttonStyle,
          {borderColor: colors.gray100},
          styles.mr8,
        ]}>
        <SearchLg />
      </TouchableOpacity>
      <TouchableOpacity
        style={[localStyles.buttonStyle, {borderColor: colors.gray100}]}>
        <Filter_lines />
      </TouchableOpacity>
    </View>
  );
  const renderCaruosel = ({item}) => {
    return (
      <>
        <Spacer height={16} />
        <Carousel item={item} loader={postLoading} />
      </>
    );
  };

  return (
    <CSafeAreaView style={[{backgroundColor: colors.white}]}>
      <TopHeader search_icon={false} plus_icon={false} />
      <View style={[localStyles.root, {backgroundColor: colors.gray50}]}>
        <FlatList
          ListHeaderComponent={categoryFunction}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderCaruosel}
          data={post}
        />
      </View>
    </CSafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
  searchFormStyleContainer: {
    ...styles.rowSpaceBetween,
    ...styles.ph16,
    paddingTop: moderateScale(8),
    paddingBottom: moderateScale(16),
    borderBottomLeftRadius: moderateScale(16),
    borderBottomRightRadius: moderateScale(16),
  },
  buttonStyle: {
    borderWidth: moderateScale(1.2),
    borderRadius: moderateScale(8),
    padding: 10,
  },
  addButton: {
    height: getHeight(49),
    ...styles.rowCenter,
    borderRadius: moderateScale(8),
    borderWidth: moderateScale(1.28),
    borderColor: commonColor.grayScale1,
  },
});
