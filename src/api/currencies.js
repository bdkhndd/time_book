import {useMemo} from 'react';
import {axiosCurrency, endpoints, fetcher} from '../utils/axios';
import useSWR from 'swr';

export function useGetCurrencies(body) {
  const URL = endpoints.currencies.list;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosCurrency, 'post', {time_range: body}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      currencyError: error,
      currency: data || {},
      currencyLoading: isLoading,
      currencyValidating: isValidating,
      currencyFetcher: mutate,
      currencyPagination: data?.pagination || {},
      currencyEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
