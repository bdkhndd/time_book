import {StyleSheet, View} from 'react-native';
import React from 'react';
import * as Animatable from 'react-native-animatable';
import {styles} from '../themes';
import {deviceWidth, moderateScale} from '../common/constants';
import {useSelector} from 'react-redux';
import Spacer from '../common/spacer';

const NewsSkeleton = () => {
  const colors = useSelector(state => state.theme.theme);

  return (
    <View style={localStyles.root}>
      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImage,
          {
            backgroundColor: colors.gray100,
          },
        ]}>
        <View style={[styles.rowStart]}>
          <Animatable.View
            animation="pulse"
            iterationCount="infinite"
            style={[
              localStyles.loadingImageNews,
              {
                backgroundColor: colors.gray50,
              },
            ]}
          />
          <View>
            <Animatable.View
              animation="pulse"
              iterationCount="infinite"
              style={[
                localStyles.text,
                {
                  backgroundColor: colors.gray50,
                },
              ]}
            />
            <Spacer height={16} />
            <Animatable.View
              animation="pulse"
              iterationCount="infinite"
              style={[
                localStyles.text1,
                {
                  backgroundColor: colors.gray50,
                },
              ]}
            />
          </View>
        </View>
      </Animatable.View>
      <Spacer height={8} />
      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImage,
          {
            backgroundColor: colors.gray100,
          },
        ]}>
        <View style={[styles.rowStart]}>
          <Animatable.View
            animation="pulse"
            iterationCount="infinite"
            style={[
              localStyles.loadingImageNews,
              {
                backgroundColor: colors.gray50,
              },
            ]}
          />
          <View>
            <Animatable.View
              animation="pulse"
              iterationCount="infinite"
              style={[
                localStyles.text,
                {
                  backgroundColor: colors.gray50,
                },
              ]}
            />
            <Spacer height={16} />
            <Animatable.View
              animation="pulse"
              iterationCount="infinite"
              style={[
                localStyles.text1,
                {
                  backgroundColor: colors.gray50,
                },
              ]}
            />
          </View>
        </View>
      </Animatable.View>
      <Spacer height={8} />

      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={[
          localStyles.loadingImage,
          {
            backgroundColor: colors.gray100,
          },
        ]}>
        <View style={[styles.rowStart]}>
          <Animatable.View
            animation="pulse"
            iterationCount="infinite"
            style={[
              localStyles.loadingImageNews,
              {
                backgroundColor: colors.gray50,
              },
            ]}
          />
          <View>
            <Animatable.View
              animation="pulse"
              iterationCount="infinite"
              style={[
                localStyles.text,
                {
                  backgroundColor: colors.gray50,
                },
              ]}
            />
            <Spacer height={16} />
            <Animatable.View
              animation="pulse"
              iterationCount="infinite"
              style={[
                localStyles.text1,
                {
                  backgroundColor: colors.gray50,
                },
              ]}
            />
          </View>
        </View>
      </Animatable.View>
    </View>
  );
};

export default NewsSkeleton;

const localStyles = StyleSheet.create({
  root: {
    ...styles.flex,
  },
  loadingImage: {
    height: moderateScale(95),
    width: deviceWidth - 36,
    borderRadius: moderateScale(8),
    justifyContent: 'center',
  },
  loadingImageNews: {
    height: moderateScale(80),
    width: moderateScale(80),
    left: 16,
    borderRadius: moderateScale(16),
  },
  text: {
    height: moderateScale(20),
    width: moderateScale(200),
    left: 32,
    borderRadius: moderateScale(16),
  },
  text1: {
    height: moderateScale(20),
    width: moderateScale(160),
    left: 32,
    borderRadius: moderateScale(16),
  },
});
