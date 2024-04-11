import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar, useColorScheme, LogBox, Platform } from 'react-native';
import SplashScreen from 'react-native-splash-screen';
/**
 * ? Local Imports
 */

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import NetworkCheck from '@components/NetInfo/NetInfo';
import SnackBar from '@components/SnackBar/SnackBar';
import Navigation from '@navigation/index';
import { persistor, store } from '@redux/configureStore';
import ErrorBoundary from '@shared/components/ErrorBoundary/errorBoundary';

LogBox.ignoreAllLogs();

const App = () => {
  const scheme = useColorScheme();
  const isDarkMode = scheme === 'dark';

  React.useEffect(() => {
    StatusBar.setBarStyle(isDarkMode ? 'light-content' : 'dark-content');
    if (Platform.OS === 'android') {
      StatusBar.setBackgroundColor('rgba(0,0,0,0)');
      StatusBar.setTranslucent(true);
    }

    // setTimeout(() => {
    //   SplashScreen.hide();
    // }, 750);
  }, [scheme, isDarkMode]);


  return (
    <ErrorBoundary>
      <Provider store={store}>
        <PersistGate persistor={persistor}>
          <Navigation />
          <NetworkCheck btnVisible />
          <SnackBar />
        </PersistGate>
      </Provider>
    </ErrorBoundary>
  );
};

export default App;
