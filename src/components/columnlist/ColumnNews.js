import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import CText from '../common/CText';
import {deviceWidth, moderateScale} from '../../common/constants';
import {commonColor, styles} from '../../themes';
import variables from '../../constans/variables';
import moment from 'moment';
import FastImage from 'react-native-fast-image';

const ColumnNews = ({onPress, data, columnLoading}) => {
  const {NewsGroup, image_path, subject, created_at} = data;
  const formattedDate = moment(created_at).format('YYYY.MM.DD');
  const [loading, setLoading] = useState(columnLoading);
  return (
    <TouchableOpacity onPress={() => onPress(data)} style={styles.flexRow}>
      <View>
        <FastImage
          style={localStyles.images}
          source={{
            uri: `${variables.IMAGEURL}${image_path}`,
            headers: {Authorization: 'someAuthToken'},
            priority: FastImage.priority.normal,
          }}
          onLoad={() => setLoading(false)}
          resizeMode={FastImage.resizeMode.cover}
        />
        {loading && (
          <ActivityIndicator
            style={localStyles.loader}
            size="large"
            color={commonColor.grayScale400}
          />
        )}
      </View>
      <View style={[styles.justifyBetween, styles.pl16, styles.flex]}>
        <View style={styles.rowStart}>
          <CText color={commonColor.green} type={'m12'}>
            {NewsGroup?.dictionary_name}
          </CText>
        </View>
        <CText numberOfLines={2} color={commonColor.grayScale9} type={'m14'}>
          {subject}
        </CText>
        <CText color={commonColor.grayScale500} type={'r12'}>
          {formattedDate}
        </CText>
      </View>
    </TouchableOpacity>
  );
};

export default ColumnNews;

const localStyles = StyleSheet.create({
  images: {
    width: deviceWidth / 3 - moderateScale(16),
    height: deviceWidth / 3 - moderateScale(16),
    borderRadius: moderateScale(8),
  },
  loader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)', // Optional: You can set a background color for the loader
  },
});
