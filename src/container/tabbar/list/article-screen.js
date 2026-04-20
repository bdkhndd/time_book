import {View} from 'react-native';
import React, {useRef} from 'react';
import {useSelector} from 'react-redux';

//utils
import {Frame01, Search} from '../../../assets/svgs';
import {styles} from '../../../themes';

//components
import CEmpty from '../../../components/common/CEmpty';
import CSafeAreaView from '../../../components/common/CSafeAreaView';
import {CHeader} from '../../../components/common/CHeader';
import {useGetDirectory} from '../../../api';
import AnimationTopTab from '../../../components/article/animation-top-tab';

const ArticleScreen = ({navigation}) => {
  const colors = useSelector(state => state.theme.theme);
  const actionSheetRef = useRef(null);
  const {directory, directoryError, directoryLoading} =
    useGetDirectory('/ARTICLE_CATEGORY');
  const categoriesWithAll = [{id: 70, directory_name: 'Бүгд'}, ...directory];
  const handlePressRightIcon = () => {
    actionSheetRef.current?.show();
  };

  return (
    <CSafeAreaView style={[styles.flex, {backgroundColor: colors.gray50}]}>
      <View style={[styles.flex, {backgroundColor: colors.gray50}]}>
        <CHeader
          total={'Нийтлэл'}
          rightIcon={<Search />}
          onPressRightIcon={handlePressRightIcon}
        />
        {directory && !directoryError && directoryLoading === false ? (
          <AnimationTopTab categories={categoriesWithAll} />
        ) : (
          <CEmpty text={'Одоогоор нийтлэл хоосон байна'} icon={<Frame01 />} />
        )}
      </View>
    </CSafeAreaView>
  );
};

export default ArticleScreen;
