import {useMemo} from 'react';
import useSWR from 'swr';
import {
  axiosCurrency,
  axiosWeatherGov,
  endpoints,
  fetcher,
} from '../../utils/axios';

export function useGetWeather(body) {
  const URL = endpoints.weather.list;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosCurrency, 'post', body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      weatherError: error,
      weather: data || {},
      weatherLoading: isLoading,
      weatherValidating: isValidating,
      weatherFetcher: mutate,
      weatherPagination: data?.pagination || {},
      weatherEmpty: !isLoading && !error && !data?.data?.length,
    }),

    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetWeatherGov(body) {
  const URL = endpoints.weather.gov;
  const request_body = body || {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosWeatherGov, 'post', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      govError: error,
      gov: data || {},
      govLoading: isLoading,
      govValidating: isValidating,
      govFetcher: mutate,
      govPagination: data?.pagination || {},
      govEmpty: !isLoading && !error && !data?.data?.length,
    }),

    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
