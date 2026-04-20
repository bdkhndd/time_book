import {useMemo, useReducer} from 'react';
import AuthReducer from '../context/AuthContext/authReducer';
import axios from 'axios';
import variables from './variables';
import {setSession} from '../context/utils';

const instance = axios.create({
  baseURL: variables.APP_BASE_URL,
  timeout: 30000,
  headers: {'Content-Type': 'application/json '},
});
const instanceLogin = axios.create({
  baseURL: variables.LOGIN,
  timeout: 30000,
  headers: {'Content-Type': 'application/json '},
});
const instanceUser = axios.create({
  baseURL: variables.USER,
  timeout: 30000,
  headers: {'Content-Type': 'application/json '},
});

const instanceGeneral = axios.create({
  baseURL: variables.AUTHUSER,
  timeout: 30000,
  headers: {'Content-Type': 'application/json '},
});

const instanceUserWithToken = axios.create({
  baseURL: variables.USERWITH,
  timeout: 30000,
  headers: {'Content-Type': 'application/json '},
});
// old
const instanceMap = axios.create({
  baseURL: variables.IMAP,
  timeout: 30000,
  headers: {'Content-Type': 'application/json '},
});

export const Api = () => {
  const initialState = {
    userToken: null,
    registerUser: null,
    loggedUser: null,
  };
  const [state, dispatch] = useReducer(AuthReducer, initialState);
  const handlers = useMemo(
    () => ({
      //хэрэглэгчийн нэвтрэх
      signIn: async data => {
        const {token} = data;

        let payload = {
          token,
          data,
        };
        setSession(token);
        dispatch({type: 'SIGN_IN', payload});
      },
      setSensetiveToken: async data => {
        let payload = {
          token: data,
        };
        dispatch({type: 'SET_INITIAL_TOKEN', payload});
      },

      //хэрэглэгч гарах
      signOut: () => dispatch({type: 'SIGN_OUT'}),

      //бүртгэл хийгдэж байгаа бүртгэлийн мэдээллийг хадгалах
      registerUserUpdateData: (type, data) => {
        let obj = {
          type,
          data,
        };
        dispatch({type: 'REGISTER_USER_UPDATE_DATA', payload: obj});
      },

      //бүртгэл хийгдэж байгаа хэрэглэгчийн мэдээллийг шинэчлэх
      registerUpdateData: data => {
        dispatch({type: 'REGISTER_UPDATE_DATA', payload: data});
      },

      //login хийгдэж байгаа хэрэглэгчийн бүртгэлийн мэдээллийг хадгалах
      loggedInUserData: data => {
        dispatch({type: 'LOGGED_USER_DATA', payload: data});
      },

      //нэвтэрсэн байгаа хэрэглэгчийн мэдээллийг dynamic аар солих
      loggedInUserDataUpdate: (type, data) => {
        let obj = {
          type,
          data,
        };
        dispatch({type: 'LOGGED_USER_UPDATE_DATA', payload: obj});
      },

      signUp: () => {
        dispatch({type: 'SIGN_IN'});
      },

      //LOGIN action
      LOGIN: async (url, data) => {
        var res = await instanceLogin.post(url, data, {
          headers: {
            Authorization: variables.BASIC_AUTH,
            'Content-Type': 'application/json',
          },
        });
        // dispatch({type: 'LOGGED_USER_UPDATE_DATA', payload: {data:res,token:res?.data?.token}});
        return res;
      },

      GET: async (url, isToken = false) => {
        return instanceUser.get(
          url,
          isToken
            ? {
                headers: {
                  Authorization: `Bearer ${state.userToken}`,
                },
              }
            : '',
        );
      },

      POST: async (
        url,
        isToken = false,
        data,
        contentType = 'application/json',
      ) => {
        return await instance.post(
          url,
          data,
          isToken === true
            ? {
                headers: {
                  Authorization: `Bearer ${state?.userToken}`,
                  'Content-Type': contentType,
                },
              }
            : {
                headers: {
                  'Content-Type': contentType,
                },
              },
        );
      },

      POSTMAP: async (
        url,
        isToken = false,
        data,
        contentType = 'application/json',
      ) => {
        return await instanceMap.post(
          url,
          data,
          isToken === true
            ? {
                headers: {
                  Authorization: `Bearer ${state?.userToken}`,
                  'Content-Type': contentType,
                },
              }
            : {
                headers: {
                  'Content-Type': contentType,
                },
              },
        );
      },
      POSTROUTE: async (url, data) => {
        return await instanceMap.post(url, data);
      },
      POSTGENERAL: async (
        url,
        isToken = false,
        data,
        contentType = 'application/json',
      ) => {
        return await instanceGeneral.post(
          url,
          data,
          isToken === true
            ? {
                headers: {
                  Authorization: `Bearer ${state?.userToken}`,
                  'Content-Type': contentType,
                },
              }
            : {
                headers: {
                  Authorization: variables.BASIC_AUTH,
                  'Content-Type': 'application/json',
                },
              },
        );
      },
      POSTFETCHER: async (
        url,
        isToken = false,
        data,
        contentType = 'application/json',
      ) => {
        return await instanceUserWithToken.post(
          url,
          data,
          isToken === true
            ? {
                headers: {
                  Authorization: `Bearer ${state?.userToken}`,
                  'Content-Type': contentType,
                },
              }
            : {
                headers: {
                  Authorization: variables.BASIC_AUTH,
                  'Content-Type': 'application/json',
                },
              },
        );
      },

      PUT: async (url, isToken = false, data) => {
        return await instance.put(
          url,
          data,
          isToken
            ? {
                headers: {
                  Authorization: `Bearer ${state.userToken}`,
                },
              }
            : '',
        );
      },
    }),

    [state],
  );
  return {handlers, state};
};
