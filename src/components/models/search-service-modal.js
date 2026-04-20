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
import {styles} from '../../themes';
import {AppBarWithSearchNews} from '../common/CHeader';
import CSafeAreaView from '../common/CSafeAreaView';
import NewsHorizantalCard from '../card/news-horizantal-card';
import {useNavigation} from '@react-navigation/native';
import {StackNav} from '../../navigation/NavigationKeys';
import CEmpty from '../common/CEmpty';
import {useDebounce} from '../../context/useDebounce';
import {NewsSearchSkeloton} from '../common/Cskeletons';
import {useSelector} from 'react-redux';
import {useGetServicesStatusTrue} from '../../api/services/service';
import ServicesItem from '../services/services-item';
import {moderateScale} from '../../common/constants';
import {sServices} from '../../utils/shortDate';

const SearchServiceModal = props => {
  const {visible, onPressModalClose, onPressCloseCreateModal} = props;
  const colors = useSelector(state => state.theme.theme);
  const navigation = useNavigation();
  const inputRef = useRef(null);
  const [filter, setFilter] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const debouncedQuery = useDebounce(filter);

  const filter_data = useMemo(() => {
    return {
      field_name: 'service_name',
      operation: 'like',
      value: debouncedQuery ? `${debouncedQuery}%` : '',
    };
  }, [debouncedQuery]);

  const {servicesStatus, servicesStatusError, servicesStatusLoading} =
    useGetServicesStatusTrue(filter_data);

  const handlePressItems = route => {
    navigation.navigate(route);
  };

  // render news horizantal cards
  const renderServices = ({item}) => {
    const {service_name, service_type} = item;
    return (
      <>
        <ServicesItem
          name={service_name}
          service_type={service_type}
          onPressItem={() => handlePressItems(sServices(service_type, false))} // service_name orj irhed bucaahdaa false bwal route bucaana true bwal icon
        />
      </>
    );
  };
  const ItemSeparator = () => <View style={localStyles.separator} />;

  // render body
  const renderBody = (
    <>
      <FlatList
        data={servicesStatus}
        renderItem={renderServices}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.pv12]}
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={
          <View style={[styles.flexCenter]}>
            <CEmpty
              text={`"${debouncedQuery}" түлхүүр үгт тохирох үйлчилгээний мэдээлэл олдсонгүй`}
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
                {servicesStatusLoading == false ? (
                  renderBody
                ) : (
                  <NewsSearchSkeloton />
                )}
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
    ...styles.flex,
  },
  separator: {
    height: moderateScale(4),
  },
});

export default SearchServiceModal;
