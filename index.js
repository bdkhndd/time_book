/**
 * @format
 */

import {AppRegistry, Text} from 'react-native';
import {Provider} from 'react-redux';
import {name as appName} from './app.json';
import App from './src';
import store from './src/redux/store';
import {InternetConnectionProvider} from './src/context/AuthContext/InternetConnectionContext';

const RNRoot = () => {
  return (
    <Provider store={store}>
      <InternetConnectionProvider>
        <App />
      </InternetConnectionProvider>
    </Provider>
  );
};

AppRegistry.registerComponent(appName, () => RNRoot);
