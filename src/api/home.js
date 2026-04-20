import useSWR from 'swr';
import {
  axiosAimag,
  axiosCurrency,
  axiosHaab,
  axiosNews,
  axiosZurhai,
  endpoints,
  fetcher,
} from '../utils/axios';
import {useMemo} from 'react';
import {
  fToMnGetDateFirst,
  fToMnGetDateLast,
  fToMnGetDayandTomorrow,
} from '../utils/formatTime';

// get home news
export function useGetNewsHome() {
  const URL = endpoints.news.list;

  const request_body = {
    filter: [
      {
        field_name: 'is_highlight',
        operation: '=',
        value: 'true',
      },
    ],
    sort: 'created_at desc',
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosNews, 'post', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      newsError: error,
      news: data?.data || [],
      newsLoading: isLoading,
      newsValidating: isValidating,
      newsFetcher: mutate,
      newsPagination: data?.pagination || {},
      newsEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
export function useGetNewsList(dates) {
  const startFormatted = dates?.startDate
    ? fToMnGetDateLast(dates?.startDate)
    : '';
  const endFormatted = dates?.endDate ? fToMnGetDateFirst(dates?.endDate) : '';

  const URL = endpoints.news.list;

  const request_body = {
    filter: [
      {
        field_name: 'is_highlight',
        operation: '=',
        value: 'true',
      },
      dates?.startDate && {
        field_name: 'created_at',
        operation: '>',
        value: `'${startFormatted}'`,
      },
      dates?.endDate && {
        field_name: 'created_at',
        operation: '<',
        value: `'${endFormatted}'`,
      },
    ],
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosNews, 'post', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      newsError: error,
      news: data?.data || [],
      newsLoading: isLoading,
      newsValidating: isValidating,
      newsFetcher: mutate,
      newsPagination: data?.pagination || {},
      newsEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
// get all news data api
export function useGetNewsAll(body) {
  const URL = endpoints.news.list;

  const request_body = body;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosNews, 'post', request_body || {}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      newsAllError: error,
      newsAll: data?.data || [],
      newsAllLoading: isLoading,
      newsAllValidating: isValidating,
      newsAllFetcher: mutate,
      newsAllPagination: data?.pagination || {},
      newsAllEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
// get home zurhai
export function useGetZurhaiDay() {
  const URL = endpoints.horoscope.list;
  const body = {
    filter: [
      {
        field_name: 'day_date',
        operation: 'BETWEEN',
        value: fToMnGetDayandTomorrow(),
      },
    ],
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosZurhai, 'post', body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      zurhaiError: error,
      zurhai: data?.data || [],
      zurhaiLoading: isLoading,
      zurhaiValidating: isValidating,
      zurhaiFetcher: mutate,
      zurhaiPagination: data?.pagination || {},
      zurhaiEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

//get event home
export function useGetEvent(body) {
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

//get home course
export function useGetCourse(body) {
  const URL = endpoints.course.course_list;
  const request_body = body || {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosNews, 'post', {request_body}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      courseError: error,
      course: data?.data || [],
      courseLoading: isLoading,
      courseValidating: isValidating,
      courseFetcher: mutate,
      coursePagination: data?.pagination || {},
      courseEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

//get home banner
export function useGetBanner() {
  const URL = endpoints.banner.banner_list;
  const request_body = {
    sort: 'created_at desc',
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosAimag, 'post', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      bannerError: error,
      banner: data?.data || [],
      bannerLoading: isLoading,
      bannerValidating: isValidating,
      bannerFetcher: mutate,
      bannerPagination: data?.pagination || {},
      bannerEmpty: !isLoading && !error && !data?.data?.length,
    }),

    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

//get home aarticle
export function useGetArticle(body) {
  const URL = endpoints.article.article_list;
  const request_body = body || {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosNews, 'post', {request_body}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      articleError: error,
      article: data?.data || [],
      articleLoading: isLoading,
      articleValidating: isValidating,
      articleFetcher: mutate,
      articlePagination: data?.pagination || {},
      articleEmpty: !isLoading && !error && !data?.data?.length,
    }),

    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

//get home advise
export function useGetAdvice(body) {
  const URL = endpoints.advise.advice_list;
  const request_body = body || {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosNews, 'post', {request_body}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      adviceError: error,
      advice: data?.data || [],
      adviceLoading: isLoading,
      adviceValidating: isValidating,
      adviceFetcher: mutate,
      advicePagination: data?.pagination || {},
      adviceEmpty: !isLoading && !error && !data?.data?.length,
    }),

    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetRawMaterial(body) {
  const URL = endpoints.raw_material.get_product;
  const request_body = body || {};

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosHaab, 'post', {request_body}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      rawError: error,
      raw: data?.data || [],
      rawLoading: isLoading,
      rawValidating: isValidating,
      rawFetcher: mutate,
      rawPagination: data?.pagination || {},
      rawEmpty: !isLoading && !error && !data?.data?.length,
    }),

    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetStatus(body) {
  const URL = endpoints.status.get_animal_count_list;

  const request_body = {
    // page_no: 0,
    // per_page: 24,
    // search: null,
    // sort: 'created_at desc',
    filter: [
      {
        field_name: 'aimag_id',
        operation: '=',
        value: '41',
      },
      {
        field_name: 'avg_year',
        operation: 'LIKE',
        value: '2023',
      },
      {
        field_name: 'sum_id',
        operation: 'IS',
        value: 'null',
      },
    ],
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosCurrency, 'post', request_body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      getAnimalError: error,
      getAnimal: data?.data || [],
      getAnimalLoading: isLoading,
      getAnimalValidating: isValidating,
      getAnimalFetcher: mutate,
      getAnimalPagination: data?.pagination || {},
      getAnimalEmpty: !isLoading && !error && !data?.data?.length,
    }),

    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
