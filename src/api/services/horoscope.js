import useSWR from 'swr';
import {axiosZurhai, endpoints, fetcher} from '../../utils/axios';
import {useMemo} from 'react';
import {fToMnGetMountData} from '../../utils/formatTime';

export function useGetZurhaiWest(body) {
  const URL = endpoints.horoscope.west_list;
  const request_body = body || {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosZurhai, 'post', {request_body}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      westzurhaiError: error,
      westzurhai: data?.data || [],
      westzurhaiLoading: isLoading,
      westzurhaiValidating: isValidating,
      westzurhaiFetcher: mutate,
      westzurhaiPagination: data?.pagination || {},
      westzurhaiEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
export function useGetZurhaiMount(today) {
  const URL = endpoints.horoscope.list;
  const body = {
    filter: [
      {
        field_name: 'day_date',
        operation: 'BETWEEN',
        value: fToMnGetMountData(today),
      },
    ],
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosZurhai, 'post', body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      zurhaiError: error,
      zurhai: data?.data || [],
      zurhaiLoading: isLoading,
      zurhaiValidating: isValidating,
      zurhaiFetcher: mutate,
      zurhaiPagination: data?.pagination || {},
      zurhaiEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
export function useGetEastZurhai() {
  const URL = endpoints.horoscope.east_list;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosZurhai, 'post', {}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      eastError: error,
      east: data?.data || [],
      eastLoading: isLoading,
      eastValidating: isValidating,
      eastFetcher: mutate,
      eastPagination: data?.pagination || {},
      eastEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
