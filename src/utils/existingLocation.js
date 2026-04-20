import Geolocation from '@react-native-community/geolocation';

export const getCurrentLocation = setPosition => {
  Geolocation.getCurrentPosition(
    position => {
      const {latitude, longitude} = position.coords;
      setPosition({longitude, latitude});
    },
    error => {
      console.log('Error getting location:', error);
    },
    {
      // enableHighAccuracy: true,
      timeout: 20000,
      maximumAge: 1000,
    },
  );
};
