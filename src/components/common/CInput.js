import React from 'react';
import {StyleSheet, View, TextInput} from 'react-native';
import {useSelector} from 'react-redux';
import {getHeight, moderateScale} from '../../common/constants';
import {commonColor, styles} from '../../themes';
import typography from '../../themes/typography';
import CText from './CText';

export default CInput = props => {
  let {
    _value,
    label,
    inputContainerStyle,
    inputBoxStyle,
    toGetTextFieldValue,
    placeHolder,
    keyBoardType,
    _onFocus,
    _onBlur,
    _errorText,
    _autoFocus,
    _isSecure,
    _maxLength,
    _editable = true,
    autoCapitalize,
    required = false,
    labelStyle,
    multiline,
    errorStyle,
    fieldRef,
    insideLeftIcon,
    showError = true,
    rightAccessory,
    _textLength = 0,
    textCount,
    handleTextSubmit,
    height,
  } = props;

  const colors = useSelector(state => state.theme.theme);

  // Change Text Input Value
  const onChangeText = val => {
    toGetTextFieldValue(val);
  };

  return (
    <View>
      {label && (
        <View style={[localStyle.labelContainer, labelStyle]}>
          <View style={styles.flexRow}>
            <CText
              lineHeight={20}
              fontWeight={'400'}
              align={'start'}
              color={colors.gray500}
              style={[localStyle.labelText]}
              type={'r14'}>
              {label}
            </CText>
            {required && (
              <CText style={{color: colors.alertColor}}>{' *'}</CText>
            )}
          </View>
        </View>
      )}
      <View
        style={[
          localStyle.inputContainer,
          {
            borderColor: _errorText ? colors.alertColor : colors.gray200,
            height: multiline ? moderateScale(height) : 48,
          },
          inputContainerStyle,
        ]}>
        {insideLeftIcon ? <View>{insideLeftIcon()}</View> : null}
        <TextInput
          onSubmitEditing={handleTextSubmit} // Handle text submission
          returnKeyType="search"
          ref={fieldRef}
          secureTextEntry={_isSecure}
          value={_value}
          maxLength={_maxLength}
          defaultValue={_value}
          autoFocus={_autoFocus}
          autoCorrect={false}
          autoCapitalize={autoCapitalize}
          placeholderTextColor={colors.gray500}
          onChangeText={onChangeText}
          keyboardType={keyBoardType}
          multiline={multiline}
          editable={_editable}
          onFocus={_onFocus}
          onBlur={_onBlur}
          placeholder={placeHolder}
          style={[
            localStyle.inputBox,
            {color: commonColor.grayScale9},
            {height: multiline ? getHeight(height) : getHeight(47)},
            inputBoxStyle,
            _editable == false && {color: colors.gray600},
          ]}
          {...props}
        />
        {/* Right Icon And Content Inside TextInput */}
        <View style={[]}>{rightAccessory ? rightAccessory() : null}</View>
        {!!textCount && (
          <View
            style={[
              styles.rowEnd,

              {
                bottom: moderateScale(12),
              },
            ]}>
            <CText type={'r10'}>
              {_textLength}/{_maxLength}
            </CText>
          </View>
        )}
      </View>
      {/* Error Text Message Of Input */}
      {/* {_errorText && _errorText != '' ? (
        <CText
          style={{
            ...localStyle.errorText,
            ...errorStyle,
            color: colors.alertColor,
          }}>
          {_errorText}
        </CText>
      ) : null} */}

      {_maxLength && showError && _value?.length > _maxLength ? (
        <CText style={{...localStyle.errorText, ...errorStyle}}>
          It should be maximum {_maxLength} character
        </CText>
      ) : null}
    </View>
  );
};

const localStyle = StyleSheet.create({
  labelText: {
    textAlign: 'left',
    opacity: 0.9,
  },
  inputBox: {
    ...typography.fontSizes.f14,
    ...typography.fontWeights.Regular,
    ...styles.flex,
  },
  inputContainer: {
    borderWidth: moderateScale(1.28),
    borderRadius: moderateScale(8),
    ...styles.rowSpaceBetween,
    ...styles.ph16,
    ...styles.mt5,
  },
  labelContainer: {
    // ...styles.mt5,
    ...styles.rowSpaceBetween,
    // ...styles.mb5,
  },
  errorText: {
    textAlign: 'left',
    ...typography.fontSizes.f12,
    ...styles.mt5,
    ...styles.ml10,
  },
});
