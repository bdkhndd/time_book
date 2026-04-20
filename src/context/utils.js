import {axiosAuth, axiosUser, axiosUserWith} from '../utils/axios';

export const setSession = accessToken => {
  if (accessToken) {
    axiosUser.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
    axiosUserWith.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
    axiosAuth.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
  } else {
    delete axiosUser.defaults.headers.common.Authorization;
    delete axiosUserWith.defaults.headers.common.Authorization;
    delete axiosAuth.defaults.headers.common.Authorization;
  }
};
