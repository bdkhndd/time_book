import {View, StyleSheet} from 'react-native';
import {deviceWidth, moderateScale} from '../../common/constants';
import * as Animatable from 'react-native-animatable';
import {commonColor, styles} from '../../themes';
import Spacer from '../../common/spacer';

export function AdsCategorySkeloton() {
  return (
    <View style={[localStyles.root]}>
      <View style={localStyles.topSections}>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.item}
        />

        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.item}
        />
      </View>
      <Spacer height={12} />
      <View style={localStyles.topSections}>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.itemText}
        />
      </View>
      <Spacer height={12} />
      <View style={localStyles.topSections}>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.itemText50}
        />
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.itemText1}
        />
      </View>
      <Spacer height={12} />
      <View style={localStyles.topSections}>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.itemText1}
        />
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.itemText50}
        />
      </View>
      <Spacer height={12} />
      <View style={localStyles.topSections}>
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.itemText50}
        />
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          style={localStyles.itemText1}
        />
      </View>
      <Spacer height={12} />

      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImage,
          {
            backgroundColor: commonColor.gray50,
          },
        ]}
      />
      <Spacer height={12} />

      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImage,
          {
            backgroundColor: commonColor.gray50,
          },
        ]}
      />
      <Spacer height={12} />

      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImage,
          {
            backgroundColor: commonColor.gray50,
          },
        ]}
      />
    </View>
  );
}

export function NewsSearchSkeloton() {
  return (
    <View style={[localStyles.rootNews]}>
      <Spacer height={16} />
      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImageNews,
          {
            backgroundColor: commonColor.gray50,
          },
        ]}
      />
      <Spacer height={16} />

      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImageNews,
          {
            backgroundColor: commonColor.gray50,
          },
        ]}
      />
      <Spacer height={16} />

      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImageNews,
          {
            backgroundColor: commonColor.gray50,
          },
        ]}
      />
      <Spacer height={16} />

      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImageNews,
          {
            backgroundColor: commonColor.gray50,
          },
        ]}
      />
      <Spacer height={16} />

      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImageNews,
          {
            backgroundColor: commonColor.gray50,
          },
        ]}
      />
    </View>
  );
}

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
    ...styles.p16,
  },

  loadingImage: {
    height: moderateScale(150),
    width: deviceWidth - moderateScale(32),
    borderRadius: moderateScale(12),
  },
  loaderText: {
    backgroundColor: commonColor.gray100,
    height: moderateScale(20),
    width: moderateScale(230),
    borderRadius: moderateScale(999),
    marginVertical: moderateScale(10),
  },
  loadingText1: {
    ...styles.mv10,
    height: moderateScale(25),
    backgroundColor: commonColor.gray100,
    borderRadius: moderateScale(999),
    width: deviceWidth - moderateScale(100),
  },
  loadingText2: {
    height: moderateScale(14),
    backgroundColor: commonColor.gray100,
    borderRadius: 10,
    width: deviceWidth / 3 - moderateScale(50),
  },
  topSections: {
    ...styles.rowSpaceBetween,
  },

  item: {
    height: moderateScale(40),
    borderRadius: moderateScale(12),
    backgroundColor: commonColor.gray50,
    width: deviceWidth / 2 - moderateScale(25),
  },
  itemText: {
    height: moderateScale(20),
    borderRadius: moderateScale(12),
    backgroundColor: commonColor.gray50,
    width: deviceWidth / 2 - moderateScale(50),
  },
  itemText1: {
    height: moderateScale(15),
    borderRadius: moderateScale(12),
    backgroundColor: commonColor.gray50,
    width: deviceWidth / 2 - moderateScale(25),
  },
  itemText50: {
    height: moderateScale(15),
    borderRadius: moderateScale(12),
    backgroundColor: commonColor.gray50,
    width: deviceWidth / 2 - moderateScale(60),
  },

  //
  rootNews: {
    ...styles.flex,
  },
  loadingImageNews: {
    height: moderateScale(104),
    width: deviceWidth - moderateScale(32),
    borderRadius: moderateScale(12),
  },
});
