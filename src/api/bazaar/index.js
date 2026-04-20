import useSWR from 'swr';
import {useMemo} from 'react';
import {
  fetcher,
  endpoints,
  axiosBazaarGeneral,
  axiosBazaarUser,
} from '../../utils/axios';

// import { fetcher, endpoints, axiosUser } from 'src/utils/axios';

// ----------------------------------------------------------------------

export function useGetCategory() {
  const URL = endpoints.bazaar.category_list;

  const request_body = {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosBazaarGeneral, 'post', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      categoryError: error,
      category: data || [],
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

export function useGetPostList() {
  const URL = endpoints.bazaar.post_list_category;

  const request_body = {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosBazaarUser, 'get', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      postError: error,
      post: data || [],
      postLoading: isLoading,
      postValidating: isValidating,
      postFetcher: mutate,
      postPagination: data?.pagination || {},
      postEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetSelectedCategory(id) {
  const URL = endpoints.bazaar.get_ref_sorted(id);

  const request_body = {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosBazaarGeneral, 'get', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      selectCategoryError: error,
      selectCategory: data || [],
      selectCategoryLoading: isLoading,
      selectCategoryValidating: isValidating,
      selectCategoryFetcher: mutate,
      selectCategoryPagination: data?.pagination || {},
      selectCategoryEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
export function useGetSearchAds(datas) {
  const URL = endpoints.bazaar.search_posts;

  const request_body = {
    page_no: 0,
    per_page: 24,
    search: null,
    sort: 'created_at desc',
    filter: [
      {
        field_name: 'sorted_id',
        operation: 'like',
        value: `${datas?.sorted_id}%`,
      },
      {
        field_name: 'aimag_id',
        operation: '=',
        value: null,
      },
      {
        field_name: 'district_id',
        operation: '=',
        value: null,
      },
      {
        field_name: 'sale_type_id',
        operation: '=',
        value: null,
      },
      {
        field_name: 'rating',
        operation: '>',
        value: null,
      },
      {
        field_name: 'sale_price',
        operation: 'between',
        value: '0,999999999 ',
      },
    ],
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosBazaarUser, 'post', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      adsError: error,
      ads: data?.data || [],
      adsLoading: isLoading,
      adsValidating: isValidating,
      adsFetcher: mutate,
      adsPagination: data?.pagination || {},
      adsEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetDetail(id) {
  const URL = endpoints.bazaar.get_detail_ad(id);

  const request_body = {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosBazaarUser, 'get', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      detailError: error,
      detail: data || [],
      detailLoading: isLoading,
      detailValidating: isValidating,
      detailFetcher: mutate,
      detailPagination: data?.pagination || {},
      detailEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
export function useGetSimilarPosts(ref_id) {
  const URL = endpoints.bazaar.get_similar_ad;

  const request_body = {
    page_no: 0,
    per_page: 8,
    sort: 'created_at desc',
    filter: [
      {
        field_name: 'ref_id',
        operation: '=',
        value: String(ref_id ?? ''),
      },
    ],
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosBazaarUser, 'post', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      similarError: error,
      similar: data?.data || [],
      similarLoading: isLoading,
      similarValidating: isValidating,
      similarFetcher: mutate,
      similarPagination: data?.pagination || {},
      similarEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
