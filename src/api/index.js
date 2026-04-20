import {useMemo} from 'react';
import {axiosAimag, axiosHaab, endpoints, fetcher} from '../utils/axios';
import useSWR from 'swr';

export function useGetDirectory(direct) {
  const URL =
    endpoints.directory.get_directory_list_fordropdown_no_token(direct);

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosAimag, 'get'],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      directoryError: error,
      directory: data || [],
      directoryLoading: isLoading,
      directoryValidating: isValidating,
      directoryFetcher: mutate,
      directoryPagination: data?.pagination || {},
      directoryEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetConstantList(value) {
  const URL = endpoints.const.list(value);

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosAimag, 'get', {}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      constantError: error,
      constant: data || [],
      constantLoading: isLoading,
      constantValidating: isValidating,
      constantFetcher: mutate,
      constantPagination: data?.pagination || {},
      constantEmpty: !isLoading && !error && !data?.data?.length,
    }),

    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetRawCategory(body) {
  const URL = endpoints.raw_material.haab_product_list;
  const request_body = body || {};
  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosHaab, 'post', {request_body}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      categoryError: error,
      category: data?.data || [],
      categoryLoading: isLoading,
      categoryValidating: isValidating,
      categoryFetcher: mutate,
      categoryPagination: data?.pagination || {},
      categoryEmpty: !isLoading && !error && !data?.data?.length,
    }),

    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
export function useGetRawProductList(body) {
  const URL = endpoints.raw_material.get_product;
  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosHaab, 'post', body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      productError: error,
      product: data?.data || [],
      productLoading: isLoading,
      productValidating: isValidating,
      productFetcher: mutate,
      productPagination: data?.pagination || {},
      productEmpty: !isLoading && !error && !data?.data?.length,
    }),

    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
