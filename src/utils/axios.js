import axios from 'axios';

import variables from '../constans/variables';
import {Api} from '../constans/Api';
import {useContext} from 'react';
import {AuthContext} from '../context/AuthContext/authContext';
import {err} from 'react-native-svg';

// ----------------------------------------------------------------------

export const axiosUser = axios.create({baseURL: variables.AUTHUSER});

axiosUser.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      console.log(error),
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

// ----------------------------------------------------------------------

export const axiosUserWith = axios.create({baseURL: variables.USERWITH});

axiosUserWith.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      console.log(error),
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

// ----------------------------------------------------------------------

export const axiosAuth = axios.create({baseURL: variables.GENERAL});

axiosAuth.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      console.log(error),
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

// ----------------------------------------------------------------------

const headersCurrency = {
  Authorization: variables.BASIC_AUTH,
  'Content-Type': 'application/json',
};
export const axiosCurrency = axios.create({
  baseURL: variables.WEATHER,
  headersCurrency,
});

axiosUser.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

// ----------------------------------------------------------------------

export const axiosGeneral = axios.create({baseURL: variables.AUTHGENERAL});

axiosGeneral.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

export const axiosHaab = axios.create({baseURL: variables.HAAB});

axiosHaab.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

// ----------------------------------------------------------------------

const headers = {
  Authorization: variables.BASIC_AUTH,
  'Content-Type': 'application/json',
};

// ----------------------------------------------------------------------
export const axiosCRUD = axios.create({
  baseURL: variables.AUTHUSER,
  headers,
});

axiosCRUD.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

export const axiosLogin = axios.create({baseURL: variables.LOGIN, headers});

axiosLogin.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);
export const axiosNews = axios.create({baseURL: variables.AUTHUSER, headers});

axiosLogin.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

export const axiosAimag = axios.create({
  baseURL: variables.AUTHGENERAL,
  headers,
});

axiosAimag.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

export const axiosAuthGeneral = axios.create({
  baseURL: variables.AUTHGENERAL,
  headers,
});

axiosAuthGeneral.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      error?.response?.data?.response_msg || 'Something went wrong',
    ),
);

export const axiosPass = axios.create({
  baseURL: variables.AUTHGENERAL,
  headers,
});

axiosPass.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response) || 'Something went wrong',
    ),
);

// ----------------------------------------------------------------------

//password
export const axiosPassword = axios.create({
  baseURL: variables.PASSWORD,
  headers,
});

axiosAimag.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

// ----------------------------------------------------------------------

// herder
export const axiosWeatherGov = axios.create({
  baseURL: variables.HERDERWEATHER,
  headers,
});

axiosAimag.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

// ----------------------------------------------------------------------
export const axiosZurhai = axios.create({baseURL: variables.ZURHAI, headers});

axiosAimag.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

// ----------------------------------------------------------------------

// bazaar api
export const axiosBazaarGeneral = axios.create({
  baseURL: variables.GENERAL_BAZAAR,
});

axiosAimag.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

// ----------------------------------------------------------------------
//suer
export const axiosBazaarUser = axios.create({
  baseURL: variables.USER_BAZAAR,
});

axiosAimag.interceptors.response.use(
  res => res,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

// ----------------------------------------------------------------------

export const fetcher = async args => {
  const [url, customAxios, method, body, config] = Array.isArray(args)
    ? args
    : [args];

  const response = await customAxios[method](url, body, {...config});

  return response?.data;
};

// ----------------------------------------------------------------------

export const endpoints = {
  const: {
    list: value => `/get_constant_list_fordropdown/${value}`,
  },
  get_auth_info: {},
  post: {
    list: '/get_post_list',
    like: id => `/like_post/${id}`,
    like_comment: id => `/like_post_comment/${id}`,
    create_comment: '/create_post_comment/',
    comment_list: `/get_post_comment_list`,
    delete_post: id => `/delete_post/${id}`,
    repost: id => `/repost/${id}`,
    create_post: `/create_post`,
  },
  directory: {
    list: '/get_directory_list',
    get_directory_list_fordropdown_no_token: direct =>
      `/get_directory_list_fordropdown_no_token${direct}`,
  },
  tourist: {
    list: '/get_herder_calendar_list',
  },
  services_dropdown: {
    list: '/get_service_list_fordropdown',
    service_status: '/get_service_list',
  },
  survey_group: {
    list: '/get_survey_group_list_no_token',
    list_with_token: '/get_survey_group_list',
    detail_with_token: id => `/get_survey_answer_response_list/${id}`,
    create_survey: id => `/create_survey_answer_response/${id}`,
  },

  news: {
    list: `/get_news_list`,
    like_comment: id => `/like_news_comment/${id}`,
  },
  event: {
    list: `/get_event_list`,
  },
  course: {
    course_list: `/get_course_list`,
  },
  banner: {
    banner_list: `/get_banner_list`,
  },
  article: {
    article_list: `/get_article_list`,
  },
  advise: {
    advice_list: `/get_advice_list`,
  },
  horoscope: {
    list: `/get_day_list`,
    west_list: `/get_west_horoscope_list`,
    east_list: `/get_east_horoscope_list`,
  },
  user: {
    herder: id => `/get_herder/${id}`,
    user_auth_info: `/get_auth_info_app`,
  },
  currencies: {
    list: '/currency/get_currency_rate_list',
  },
  weather: {
    list: '/weather/get_weather_list',
    gov: '/content',
  },
  address: {
    list: '/get_aimag_list_fordropdown',
  },
  user_group: {
    list: '/get_user_group_list_fordropdown',
  },
  create_user: {
    create_user: '/create_user',
  },
  news_comments: {
    list: '/get_news_comment_list/',
    create_comment: '/create_news_comment',
    create_comment_like: '/create_news_comment_like',
    delete_news_comment: id => `/delete_news_comment/${id}`,
  },
  //bazaar endpoints
  bazaar: {
    category_list: '/get_ref_list_fordropdown',
    post_list_category: '/get_top_post',
    get_ref_sorted: id => `/get_ref_sorted/${id}`,
    search_posts: `/search_post/`,
    get_detail_ad: id => `/get_post/${id}`,
    get_similar_ad: `/get_post_list`,

    // workspace
  },
  password: {
    reset_password: '/reset_password',
    send_email_pin: '/send_email_pin',
    check_email_pin: '/check_email_pin',
  },

  raw_material: {
    haab_product_list: '/get_haab_product_list',
    get_product: '/get_product_list',
  },
  sos: {
    get_sos_list: '/get_sos_list',
  },

  complaint: {
    list: '/get_complaint_list',
  },
  status: {
    get_animal_count_list: '/get_animal_count_list',
  },
};
