import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ACCESS_TOKEN,
  ON_BOARDING,
  THEME,
  SELECT_TYPE,
} from '../common/constants';
import 'react-native-devsettings/withAsyncStorage';

// const setUserDetail = async value => {
//   const stringifyData = JSON.stringify(value);
//   await AsyncStorage.setItem(USER_DETAIL, stringifyData);
//   return true;
// };
// const getUserDetail = async () => {
//   const getUserData = await AsyncStorage.getItem(USER_DETAIL);
//   if (!!getUserData) {
//     return JSON.parse(getUserData);
//   } else {
//     return false;
//   }
// };

const removeUserDetail = async key => {
  await AsyncStorage.removeItem(key);
};

const initialStorageValueGet = async () => {
  let asyncData = await AsyncStorage.multiGet([
    THEME,
    ON_BOARDING,
    ACCESS_TOKEN,
    SELECT_TYPE,
  ]);
  console.log('asyncData ', asyncData);
  const themeColor = JSON.parse(asyncData[0][1]);
  const onBoardingValue = JSON.parse(asyncData[1][1]);
  const acessTokenValue = JSON.parse(asyncData[2][1]);
  return {themeColor, onBoardingValue, acessTokenValue};
};

// setOnBoarding;

const setOnBoarding = async value => {
  console.log(value, 'onboarding checking');
  const stringifyData = JSON.stringify(value);
  await AsyncStorage.setItem(ON_BOARDING, stringifyData);
  return;
};
const setSelectType = async value => {
  console.log(value, 'selectType checking');
  const stringifyData = JSON.stringify(value);
  await AsyncStorage.setItem(SELECT_TYPE, stringifyData);
  return;
};
const addToRecentlyViewed = async (itemId, itemName) => {
  try {
    // Get existing recently viewed items
    const existingItems = await AsyncStorage.getItem('recentlyViewed');

    let recentlyViewed = [];

    if (existingItems) {
      // Parse existing items if they exist
      recentlyViewed = JSON.parse(existingItems);
    }

    // Add the new item to the recently viewed list
    recentlyViewed.unshift({id: itemId, name: itemName});

    // Limit the list to, let's say, the last 5 items
    recentlyViewed = recentlyViewed.slice(0, 5);

    // Save the updated recently viewed list to AsyncStorage
    await AsyncStorage.setItem(
      'recentlyViewed',
      JSON.stringify(recentlyViewed),
    );
  } catch (error) {
    console.error('Error saving recently viewed item:', error);
  }
};

export const saveToken = async value => {
  try {
    await AsyncStorage.setItem('token', value);
    return true;
  } catch (err) {
    return false;
  }
};

export const getSavedToken = async () => {
  try {
    const token = await AsyncStorage.getItem('token');
    return token;
  } catch (err) {
    return false;
  }
};

export const deleteToken = async () => {
  try {
    await AsyncStorage.removeItem('token');
    return true;
  } catch (err) {
    return false;
  }
};

export const saveId = async value => {
  try {
    await AsyncStorage.setItem('value0', value);
  } catch (err) {
    return false;
  }
};

export const getId = async () => {
  try {
    return await AsyncStorage.getItem('value0');
  } catch (err) {
    return false;
  }
};

export const deleteId = async () => {
  try {
    await AsyncStorage.removeItem('value0');
  } catch (err) {
    return false;
  }
};
export const saveUserId = id => {
  AsyncStorage.setItem('userId', id)
    .then(() => {
      console.log('User ID saved successfully');
    })
    .catch(error => {
      console.log(error);
    });
};
export const getUserId = async () => {
  try {
    const userId = await AsyncStorage.getItem('userId');
    return userId;
  } catch (error) {
    console.log(error);
  }
};
export const removeUserId = async () => {
  try {
    await AsyncStorage.removeItem('userId');
  } catch (error) {
    console.log(error);
  }
};
export const saveLoggedNotification = (value = false) => {
  AsyncStorage.setItem('Notification', value)
    .then(() => {
      console.log(`${value} save notif succes saved successfully`);
    })
    .catch(error => {
      console.log(error);
    });
};
export const getLoggedNotificationValue = async () => {
  try {
    const notificationValue = await AsyncStorage.getItem('Notification');
    console.log(`Stored notification value boolean: ${notificationValue}`);
    return notificationValue;
  } catch (error) {
    console.log(error);
  }
};
export const removeNotificationValue = async () => {
  try {
    await AsyncStorage.removeItem('Notification');
  } catch (err) {
    return false;
  }
};

// save history search
const SEARCH_HISTORY_KEY = 'searchHistory';

// Add a new search term to the history
export const addToSearchHistory = async term => {
  try {
    const history =
      JSON.parse(await AsyncStorage.getItem(SEARCH_HISTORY_KEY)) || [];
    if (!history.includes(term)) {
      const updatedHistory = [term, ...history].slice(0, 5); // Keep the latest 10 items
      await AsyncStorage.setItem(
        SEARCH_HISTORY_KEY,
        JSON.stringify(updatedHistory),
      );
    }
  } catch (error) {
    console.error('Error saving search term:', error);
  }
};

// Get the search history
export const getSearchHistory = async () => {
  try {
    const history =
      JSON.parse(await AsyncStorage.getItem(SEARCH_HISTORY_KEY)) || [];
    return history;
  } catch (error) {
    console.error('Error retrieving search history:', error);
    return [];
  }
};
// Clear the search history
export const clearSearchHistory = async () => {
  try {
    await AsyncStorage.removeItem(SEARCH_HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing search history:', error);
  }
};
export const deleteSearchHistoryItem = async term => {
  try {
    const history =
      JSON.parse(await AsyncStorage.getItem(SEARCH_HISTORY_KEY)) || [];
    const updatedHistory = history.filter(item => item !== term); // Remove the selected term
    await AsyncStorage.setItem(
      SEARCH_HISTORY_KEY,
      JSON.stringify(updatedHistory),
    );
  } catch (error) {
    console.error('Error deleting search term:', error);
  }
};

export {
  // setUserDetail, getUserDetail,
  initialStorageValueGet,
  setOnBoarding,
  removeUserDetail,
  setSelectType,
  addToRecentlyViewed,
};
