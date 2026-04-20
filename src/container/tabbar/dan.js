import {StyleSheet} from 'react-native';
import React from 'react';
import CSafeAreaView from '../../components/common/CSafeAreaView';
import {styles} from '../../themes';
import {CHeader} from '../../components/common/CHeader';
import {WebView} from 'react-native-webview';
import {useGetAuthInfo} from '../../api/user';
import Spinner from 'react-native-loading-spinner-overlay';

const Dan = () => {
  const {auth, authLoading} = useGetAuthInfo();

  const handleMessage = event => {
    const data = event.nativeEvent.data;
  };

  return (
    <CSafeAreaView style={[styles.flex]}>
      <Spinner visible={authLoading} />
      <CHeader total={'Дан баталгаажуулалт'} />
      <WebView
        source={{
          uri: `https://sso.gov.mn/oauth2/authorize?response_type=code&client_id=0b2ac7380f6e6b5b90b45f65-3bf5df064730ef8959ea3a1db52639aa&redirect_uri=https://app.uvurkhangai.gov.mn/mobileapp/dans/callback&scope=WwogICAgewogICAgICAgICJzZXJ2aWNlcyI6IFsKICAgICAgICAgICAgIldTMTAwMTAxX2dldENpdGl6ZW5JRENhcmRJbmZvIgogICAgICAgIF0sCiAgICAgICAgIndzZGwiOiAiaHR0cHM6Ly94eXAuZ292Lm1uL2NpdGl6ZW4tMS4zLjAvd3M/V1NETCIKICAgIH0KXQ==&state=${auth?.first_name}`,
        }}
        onMessage={event => handleMessage(event)}
        javaScriptEnabled
        domStorageEnabled
      />
    </CSafeAreaView>
  );
};

export default Dan;

const localStyles = StyleSheet.create({});
