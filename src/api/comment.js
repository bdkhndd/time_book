import {useContext, useMemo} from 'react';
import {axiosNews, axiosUserWith, endpoints, fetcher} from '../utils/axios';
import useSWR from 'swr';
import {AuthContext} from '../context/AuthContext/authContext';

export function useGetCommentsList(id, sort) {
  const {state} = useContext(AuthContext);

  const URL = endpoints.news_comments.list;

  const body = {
    filter: [{field_name: 'news_id', operation: '=', value: id.toString()}],
    per_page: 5,
    sort: sort,
  };
  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, state?.userToken ? axiosUserWith : axiosNews, 'post', body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      commentsError: error,
      comments: data?.data || {},
      commentsLoading: isLoading,
      commentsValidating: isValidating,
      commentsFetcher: mutate,
      commentsPagination: data?.pagination || {},
      commentsEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetCreateComment({news_id, comment, parent_id}) {
  const URL = endpoints.news_comments.create_comment;
  const field = {
    news_id: 9,
    comment: 'ss',
    parent_id: 2,
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosUserWith, 'post', field],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      commentsError: error,
      comments: data?.data || {},
      commentsLoading: isLoading,
      commentsValidating: isValidating,
      commentsFetcher: mutate,
      commentsPagination: data?.pagination || {},
      commentsEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
