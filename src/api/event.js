import {useMemo} from 'react';
import {axiosAimag, endpoints, fetcher} from '../utils/axios';
import useSWR from 'swr';

export function useGetEventList(body) {
  const URL = endpoints.event.list;
  const request_body = body || {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosAimag, 'post', {request_body}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      eventError: error,
      event: data?.data || [],
      eventLoading: isLoading,
      eventValidating: isValidating,
      eventFetcher: mutate,
      eventPagination: data?.pagination || {},
      eventEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
export function useGetEventHighlight(body) {
  const URL = endpoints.event.list;
  const request_body = body || {
    filter: [
      {
        field_name: 'day_date',
        operation: 'BETWEEN',
        value: 'asd',
      },
    ],
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosAimag, 'post', {request_body}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      eventHighError: error,
      eventHigh: data?.data || [],
      eventHighLoading: isLoading,
      eventHighValidating: isValidating,
      eventHighFetcher: mutate,
      eventHighPagination: data?.pagination || {},
      eventHighEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
