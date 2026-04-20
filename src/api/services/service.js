import {useContext, useMemo} from 'react';
import useSWR from 'swr';
import {
  axiosAimag,
  axiosNews,
  axiosUserWith,
  endpoints,
  fetcher,
} from '../../utils/axios';
import {AuthContext} from '../../context/AuthContext/authContext';

export function useGetServices() {
  const URL = endpoints.services_dropdown.list;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosAimag, 'get'],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      servicesError: error,
      services: data || {},
      servicesLoading: isLoading,
      servicesValidating: isValidating,
      servicesFetcher: mutate,
      servicesPagination: data?.pagination || {},
      servicesEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetServicesStatusTrue(value) {
  const request_body = value || {};

  const URL = endpoints.services_dropdown.service_status;
  const body = {
    filter: [
      {
        field_name: 'service_status',
        operation: '=',
        value: 'true',
      },
      request_body,
    ],
  };

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosAimag, 'post', body],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      servicesStatusError: error,
      servicesStatus: data?.data || {},
      servicesStatusLoading: isLoading,
      servicesStatusValidating: isValidating,
      servicesStatusFetcher: mutate,
      servicesStatusPagination: data?.pagination || {},
      servicesStatusEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
export function useGetServicesSurvey() {
  const {state} = useContext(AuthContext);

  const URL = state?.userToken
    ? endpoints.survey_group.list_with_token
    : endpoints.survey_group.list;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, state?.userToken ? axiosUserWith : axiosNews, 'post', {}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      surveyError: error,
      survey: data?.data || {},
      surveyLoading: isLoading,
      surveyValidating: isValidating,
      surveyFetcher: mutate,
      surveyPagination: data?.pagination || {},
      surveyEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
export function useGetServicesVoteDetail(id) {
  const URL = endpoints.survey_group.detail_with_token(id);

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosUserWith, 'post', {}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      surveyDetailError: error,
      surveyDetail: data || {},
      surveyDetailLoading: isLoading,
      surveyDetailValidating: isValidating,
      surveyDetailFetcher: mutate,
      surveyDetailPagination: data?.pagination || {},
      surveyDetailEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetServicesWeather() {
  const URL = endpoints.address.list;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosAimag, 'get', {}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      aimagError: error,
      aimag: data || {},
      aimagLoading: isLoading,
      aimagValidating: isValidating,
      aimagFetcher: mutate,
      aimagPagination: data?.pagination || {},
      aimagEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetSos() {
  const URL = endpoints.sos.get_sos_list;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosAimag, 'post', {}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      sosError: error,
      sos: data?.data || {},
      sosLoading: isLoading,
      sosValidating: isValidating,
      sosFetcher: mutate,
      sosPagination: data?.pagination || {},
      sosEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}

export function useGetComplaint(body) {
  const URL = endpoints.complaint.list;

  const request_body = body;

  const {data, isLoading, error, isValidating, mutate} = useSWR(
    [URL, axiosUserWith, 'post', request_body || {}],
    fetcher,
  );

  const memoizedValue = useMemo(
    () => ({
      complaintError: error,
      complaint: data?.data || {},
      complaintLoading: isLoading,
      complaintValidating: isValidating,
      complaintFetcher: mutate,
      complaintPagination: data?.pagination || {},
      complaintEmpty: !isLoading && !error && !data?.data?.length,
    }),
    [data, error, isLoading, isValidating, mutate],
  );

  return memoizedValue;
}
