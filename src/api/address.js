import useSWR from 'swr';
import {axiosAimag, endpoints, fetcher} from '../utils/axios';
import {useMemo} from 'react';

export function useGetAddress(body) {
  const URL = endpoints.address.list;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosAimag, 'get', body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      addressError: error,
      address: data || [],
      addressLoading: isLoading,
      addressValidating: isValidating,
      addressFetcher: mutate,
      addressPagination: data?.pagination || {},
      addressEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
export function useGetGroupUser(body) {
  const URL = endpoints.user_group.list;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosAimag, 'get', body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      userGroupError: error,
      userGroup: data || [],
      userGroupLoading: isLoading,
      userGroupValidating: isValidating,
      userGroupFetcher: mutate,
      userGroupPagination: data?.pagination || {},
      userGroupEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
