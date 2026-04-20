import {StatusBar, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {styles} from './themes';
import AppNavigator from './navigation';
import {AuthContext} from './context/AuthContext/authContext';
import {getSavedToken} from './utils/asyncstorage';
import {Api} from './constans/Api';
import {setSession} from './context/utils';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';

const App = () => {
  const {handlers, state} = Api();
  const [playerId, setPlayerId] = useState('');
  const [token1, setToken] = useState('');

  useEffect(() => {
    getSavedToken()?.then(token => {
      handlers.setSensetiveToken(token);
      setSession(token);
      setToken(token);
    });

    async function initOneSignal() {
      try {
        OneSignal.setAppId('c28add8c-4aed-43d5-9720-3ba6c6f785b3');

        const deviceState = await OneSignal.getDeviceState();
        setPlayerId(deviceState?.userId ?? '');
      } catch (e) {
        console.log('OneSignal init error:', e);
      }
    }

    initOneSignal();
  }, [state?.userToken, token1]);

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{flex: 1}}>
        <AuthContext.Provider value={{handlers, state, playerId}}>
          <View style={{flex: 1}}>
            <StatusBar />
            <AppNavigator />
          </View>
        </AuthContext.Provider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
};

export default App;
