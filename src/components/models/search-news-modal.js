// Libraries import
import React, {useMemo, useRef, useState} from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  View,
} from 'react-native';

// Local import
import {commonColor, styles} from '../../themes';
import {AppBarWithSearchNews} from '../common/CHeader';
import CSafeAreaView from '../common/CSafeAreaView';
import NewsHorizantalCard from '../card/news-horizantal-card';
import {useGetNewsAll} from '../../api/home';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';
import CEmpty from '../common/CEmpty';
import {useDebounce} from '../../context/useDebounce';
import {NewsSearchSkeloton} from '../common/Cskeletons';
import {useSelector} from 'react-redux';

const SearchNewsModal = props => {
  const {visible, onPressModalClose, onPressCloseCreateModal} = props;
  const colors = useSelector(state => state.theme.theme);
  const navigation = useNavigation();
  const inputRef = useRef(null);
  const [filter, setFilter] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const debouncedQuery = useDebounce(filter);

  const filter_data = useMemo(() => {
    return {
      filter: [
        {
          field_name: 'name',
          operation: 'like',
          value: debouncedQuery ? `${debouncedQuery}%` : '',
        },
      ],
    };
  }, [debouncedQuery]);
  const {newsAll, newsAllLoading, newsAllFetcher, newsAllError} =
    useGetNewsAll(filter_data);

  // navigate to detail screen
  const handlePressNewsDetail = item => {
    onPressCloseCreateModal();
    navigation.navigate(StackNav.NewsDetail, {news: item});
  };

  // render news horizantal cards
  const renderNews = ({item}) => {
    return (
      <NewsHorizantalCard
        onPressCard={() => handlePressNewsDetail(item)}
        itm={item}
      />
    );
  };

  // render body
  const renderBody = (
    <>
      <FlatList
        data={newsAll}
        renderItem={renderNews}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.pv12]}
        ListEmptyComponent={
          <View style={[styles.flexCenter]}>
            <CEmpty
              text={`"${debouncedQuery}" түлхүүр үгт тохирох мэдээ мэдээлэл олдсонгүй`}
            />
          </View>
        }
      />
    </>
  );

  // render main
  return (
    <>
      <Modal animationType="slide" transparent={true} visible={visible}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{flex: 1}}>
          <View style={[localStyles.modalMainContainer]}>
            <CSafeAreaView>
              <AppBarWithSearchNews
                setIsFocused={setIsFocused}
                inPutRef={inputRef}
                onSearchtext={text => setFilter(text)}
                onPressBack={onPressCloseCreateModal}
              />
              <View
                style={[
                  localStyles.container,
                  {backgroundColor: colors.gray50},
                ]}>
                {newsAllLoading == false ? renderBody : <NewsSearchSkeloton />}
              </View>
            </CSafeAreaView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
};

const localStyles = StyleSheet.create({
  modalMainContainer: {
    ...styles.flex,
  },
  container: {
    ...styles.ph16,
    ...styles.flex,
  },
});

export default SearchNewsModal;
