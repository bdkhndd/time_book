// Library Imports
import {FlatList, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';

// style and reduxs
import {useSelector} from 'react-redux';
import {styles} from '../../../themes';
import CText from '../../../components/common/CText';
import {ChevronDown24, ChevronUp} from '../../../assets/svgs';
import {TermsData} from '../../../common/test';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import Spacer from '../../../common/spacer';

// rendering main return ----------------------------------------------------------------------------
export default function Terms({navigation}) {
  const colors = useSelector(state => state.theme.theme);
  const [isOpen, setIsOpen] = useState(Array(TermsData.length).fill(false));

  const onPressList = index => {
    const newIsOpen = [...isOpen];
    newIsOpen[index] = !newIsOpen[index];
    setIsOpen(newIsOpen);
  };
  const renderDropDownList = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => onPressList(index)}
        style={[styles.pv16]}>
        <View style={styles.rowSpaceBetween}>
          <CText
            color={colors.gray950}
            fontWeight={'600'}
            type={'s16'}
            lineHeight={24}>
            {item.name}
          </CText>
          {!isOpen[index] ? (
            <ChevronUp width={24} height={24} />
          ) : (
            <ChevronDown24 width={24} height={24} />
          )}
        </View>

        {isOpen[index] ? (
          <>
            <Spacer height={20} />
            <CText
              type={'r14'}
              color={colors.gray700}
              fontWeight={'400'}
              lineHeight={20}>
              {item.des}
            </CText>
          </>
        ) : null}
      </TouchableOpacity>
    );
  };
  // rendering main
  return (
    <CSafeAreaView style={[styles.flex, {backgroundColor: colors.white}]}>
      <CHeader total={'Түгээмэл асуулт хариулт'} />
      <FlatList
        data={TermsData}
        renderItem={renderDropDownList}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        style={styles.p16}
      />
    </CSafeAreaView>
  );
}
