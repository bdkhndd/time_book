import useSWR from 'swr';
import {useMemo} from 'react';
import {
  fetcher,
  axiosUser,
  endpoints,
  axiosNews,
  axiosCRUD,
} from '../utils/axios';

// import { fetcher, endpoints, axiosUser } from 'src/utils/axios';

// ----------------------------------------------------------------------

export function useGetPosts(token) {
  const URL = endpoints.post.list;

  const request_body = {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosNews, 'post', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      postError: error,
      posts: data?.data || [],
      postsLoading: isLoading,
      postsValidating: isValidating,
      postsFetcher: mutate,
      postsPagination: data?.pagination || {},
      postsEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
//--------------------------------------------------
//comment list
export function useGetCommentList(id) {
  const URL = endpoints.post.comment_list;

  const request_body = {
    filter: [
      {
        field_name: 'post_id',
        operation: '=',
        value: id.toString() || '',
      },
    ],
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosCRUD, 'post', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      pCommentError: error,
      pComments: data?.data || [],
      pCommentLoading: isLoading,
      pCommentValidating: isValidating,
      pCommentFetcher: mutate,
      pCommentPagination: data?.pagination || {},
      pCommentEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
