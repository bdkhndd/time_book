import {useContext, useMemo} from 'react';
import {axiosAuth, axiosUser, endpoints, fetcher} from '../utils/axios';
import useSWR from 'swr';
import {AuthContext} from '../context/AuthContext/authContext';

export function useGetUser(id) {
  const URL = endpoints.user.herder(id);

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosUser, 'get'],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      herderError: error,
      herder: data || {},
      herderLoading: isLoading,
      herderValidating: isValidating,
      herderFetcher: mutate,
      herderPagination: data?.pagination || {},
      herderEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetAuthInfo() {
  const {state} = useContext(AuthContext);
  const shouldFetch = Boolean(state?.userToken);

  const URL = endpoints.user.user_auth_info;
  const {data, isLoading, error, isValidating, mutate} = useSWR(
    shouldFetch ? [URL, axiosAuth, 'get', {}] : null,
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      authError: error,
      auth: data || {},
      authLoading: isLoading,
      authValidating: isValidating,
      authFetcher: mutate,
      authPagination: data?.pagination || {},
      authEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
