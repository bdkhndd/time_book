import useSWR from 'swr';
import {axiosBazaarUser, endpoints, fetcher} from '../../utils/axios';
import {useMemo} from 'react';

export function useGetWorkSpace() {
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
        value: `1004%`,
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
      workError: error,
      work: data?.data || [],
      workLoading: isLoading,
      workValidating: isValidating,
      workFetcher: mutate,
      workPagination: data?.pagination || {},
      workEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
