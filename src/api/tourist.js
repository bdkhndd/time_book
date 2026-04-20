import {useMemo} from 'react';
import {axiosUser, endpoints, fetcher} from '../utils/axios';
import useSWR from 'swr';

export function useGetTourist(body) {
  const URL = endpoints.tourist.list;

  const request_body = body;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosUser, 'post', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      touristError: error,
      tourist: data?.data || [],
      touristLoading: isLoading,
      touristValidating: isValidating,
      touristFetcher: mutate,
      touristPagination: data?.pagination || {},
      touristEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
