import React, {createContext, useContext, useEffect, useState} from 'react';
import NetInfo from '@react-native-community/netinfo';

const InternetConnectionContext = createContext();

export const useInternetConnection = () => {
  return useContext(InternetConnectionContext);
};

export const InternetConnectionProvider = ({children}) => {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });

    return () => {
      // Unsubscribe when the context provider is unmounted
      unsubscribe();
    };
  }, []);

  const contextValue = {
    isConnected,
  };

  return (
    <InternetConnectionContext.Provider value={contextValue}>
      {children}
    </InternetConnectionContext.Provider>
  );
};
