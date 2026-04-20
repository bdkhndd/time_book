// hooks/useHomeData.ts

import {useGetCurrencies} from './currencies';
import {
  useGetAdvice,
  useGetArticle,
  useGetBanner,
  useGetCourse,
  useGetEvent,
  useGetNewsHome,
  useGetRawMaterial,
  useGetStatus,
  useGetZurhaiDay,
} from './home';
import {useGetServicesStatusTrue} from './services/service';
import {useGetWeather} from './services/weather-api';

export const useHomeData = () => {
  const {
    currency,
    currencyLoading,
    currencyError,
    currencyFetcher,
    currencyEmpty,
  } = useGetCurrencies(1);
  const {news, newsLoading, newsError, newsFetcher, newsEmpty} =
    useGetNewsHome();
  const {event, eventLoading, eventError, eventFetcher, eventEmpty} =
    useGetEvent();
  const {course, courseLoading, courseError, courseFetcher, courseEmpty} =
    useGetCourse();
  const {zurhai, zurhaiLoading, zurhaiError, zurhaiFetcher, zurhaiEmpty} =
    useGetZurhaiDay();
  const {banner, bannerLoading, bannerError, bannerFetcher, bannerEmpty} =
    useGetBanner();
  const {advice, adviceEmpty, adviceError, adviceFetcher, adviceLoading} =
    useGetAdvice();

  const {article, articleError, articleFetcher, articleLoading, articleEmpty} =
    useGetArticle();

  const {raw, rawError, rawFetcher, rawValidating, rawLoading, rawEmpty} =
    useGetRawMaterial({last: true});

  const {weather, weatherLoading, weatherError, weatherFetcher, weatherEmpty} =
    useGetWeather({
      lon: '105.952403',
      lat: '49.476783',
    });
  const {
    servicesStatus,
    servicesStatusError,
    servicesStatusLoading,
    servicesStatusFetcher,
    servicesStatusEmpty,
  } = useGetServicesStatusTrue();

  return {
    currency: {
      data: currency,
      loading: currencyLoading,
      error: currencyError,
      fetcher: currencyFetcher,
      empty: currencyEmpty,
    },
    news: {
      data: news,
      loading: newsLoading,
      error: newsError,
      fetcher: newsFetcher,
      empty: newsEmpty,
    },
    event: {
      data: event,
      loading: eventLoading,
      error: eventError,
      fetcher: eventFetcher,
      empty: eventEmpty,
    },
    course: {
      data: course,
      loading: courseLoading,
      error: courseError,

      fetcher: courseFetcher,
      empty: courseEmpty,
    },
    zurhai: {
      data: zurhai,
      loading: zurhaiLoading,
      error: zurhaiError,
      fetcher: zurhaiFetcher,
      empty: zurhaiEmpty,
    },
    banner: {
      data: banner,
      loading: bannerLoading,
      error: bannerError,
      fetcher: bannerFetcher,
      empty: bannerEmpty,
    },
    servicesStatus: {
      data: servicesStatus,
      loading: servicesStatusLoading,
      error: servicesStatusError,
      fetcher: servicesStatusFetcher,
      empty: servicesStatusEmpty,
    },
    weather: {
      data: weather,
      loading: weatherLoading,
      error: weatherError,
      fetcher: weatherFetcher,
      empty: weatherEmpty,
    },
    article: {
      data: article,
      loading: articleLoading,
      error: articleError,
      fetcher: articleFetcher,
      empty: articleEmpty,
    },
    advice: {
      data: advice,
      loading: adviceLoading,
      error: adviceError,
      fetcher: adviceFetcher,
      empty: adviceEmpty,
    },

    raw: {
      data: raw,
      loading: rawLoading,
      error: rawError,
      fetcher: rawFetcher,
      empty: rawEmpty,
    },
  };
};
