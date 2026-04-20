import {StyleSheet, TouchableOpacity, View, FlatList} from 'react-native';
import React, {useState} from 'react';
import CText from '../common/CText';
import {styles} from '../../themes';
import Spacer from '../../common/spacer';
import {useSelector} from 'react-redux';
import {moderateScale} from '../../common/constants';
import {ChevronDown} from '../../assets/svgs';

const SubCategory = ({selectCategory, onPressCategory}) => {
  const {child_ref = [], name = ''} = selectCategory || {};
  const [check, setcheck] = useState(false);
  const [data, setData] = useState(child_ref);

  const colors = useSelector(state => state.theme.theme);
  const fontSize = 14;
  const letterSpacing = fontSize * -0.016;
  const [visibleCount, setVisibleCount] = useState(6);
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleLoadMore = () => {
    if (isExpanded) {
      setVisibleCount(6); // Collapse back to the initial 5 items
    } else {
      setVisibleCount(child_ref.length); // Expand to show all items
    }
    setIsExpanded(!isExpanded); // Toggle the state
  };
  const onPress = (sorted_id, child_ref) => {
    console.log(child_ref);

    setData(child_ref.length > 0 ? child_ref : []);
    onPressCategory(sorted_id);
    setcheck(true);
  };
  const renderSubNames = ({item, index}) => {
    const {name, total_post, sorted_id, child_ref} = item;

    return (
      <TouchableOpacity
        onPress={() => onPress(sorted_id, child_ref)}
        key={index}
        style={[localStyles.columnContainer]}>
        <CText
          style={{letterSpacing}}
          color={colors.gray950}
          lineHeight={20}
          fontWeight={'600'}
          type={'s14'}
          numberOfLines={1}>
          {name}
        </CText>
        <CText
          numberOfLines={1}
          color={colors.gray500}
          fontWeight={'600'}
          type={'r12'}>
          {total_post}
        </CText>
      </TouchableOpacity>
    );
  };
  return (
    <View style={[localStyles.container]}>
      <CText
        color={colors.gray950}
        lineHeight={28}
        fontWeight={'600'}
        type={'s18'}>
        {name}
      </CText>
      <Spacer height={16} />

      {data.length > 0 ? (
        <>
          <FlatList
            data={data.slice(0, visibleCount)}
            renderItem={renderSubNames}
            extraData={data}
            numColumns={2}
            keyExtractor={(item, index) => index.toString()}
            columnWrapperStyle={{
              justifyContent: 'space-between', // This will distribute items evenly across columns
              marginBottom: 10, // Space between rows
            }}
          />
          <Spacer height={16} />
          <TouchableOpacity
            onPress={toggleLoadMore}
            style={[localStyles.loadMoreButton, {borderColor: colors.gray100}]}>
            <CText
              fontWeight={'600'}
              lineHeight={20}
              type={'s14'}
              color={colors.gray900}>
              {isExpanded ? 'Бүх ангилал нуух' : 'Бүх ангилал харах'}
            </CText>
            <ChevronDown width={20} height={20} />
          </TouchableOpacity>
        </>
      ) : null}
    </View>
  );
};

export default SubCategory;

const localStyles = StyleSheet.create({
  container: {
    ...styles.ph16,
    ...styles.pv8,
  },
  columnContainer: {
    flex: 0.45,
    ...styles.mr15,
    ...styles.rowSpaceBetween,
  },
  loadMoreButton: {
    ...styles.rowCenter,
    ...styles.pv10,
    borderRadius: moderateScale(8),
    borderWidth: moderateScale(1.28),
  },
});
