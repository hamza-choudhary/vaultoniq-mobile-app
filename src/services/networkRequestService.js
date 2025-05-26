import {useMutation, useQuery} from '@tanstack/react-query';
import {
  performDeleteRequest,
  performGetRequest,
  performPatchRequest,
  performPostRequest,
  performPutRequest,
} from './apiClient';

export function useGetQuery(key, url, params = {}, options = {}, baseUrl) {
  return useQuery({
    queryKey: key,
    queryFn: () => performGetRequest({url, params, baseUrl}),
    ...options,
  });
}

export function usePostMutation(
  url,
  onSuccess,
  onError,
  headerOptions,
  baseUrl,
) {
  return useMutation({
    mutationFn: createMutationFn({
      requestFunction: performPostRequest,
      url,
      headerOptions,
      baseUrl,
    }),
    onSuccess,
    onError,
  });
}

export function usePatchMutation(url, onSuccess, onError, baseUrl) {
  return useMutation({
    mutationFn: createMutationFn({
      requestFunction: performPatchRequest,
      url,
      baseUrl,
    }),
    onSuccess,
    onError,
  });
}

export function usePutMutation(
  url,
  onSuccess,
  onError,
  headerOptions,
  baseUrl,
) {
  return useMutation({
    mutationFn: createMutationFn({
      requestFunction: performPutRequest,
      url,
      headerOptions,
      baseUrl,
    }),
    onSuccess,
    onError,
  });
}

export function useDeleteMutation(onSuccess, onError, baseUrl) {
  //It will receive url from mutation function as it needs latest id on clicks
  return useMutation({
    mutationFn: createMutationFn({
      requestFunction: performDeleteRequest,
      baseUrl,
    }),
    onSuccess,
    onError,
  });
}

function createMutationFn({requestFunction, url, headerOptions, baseUrl}) {
  return ({payload, params = {}, deleteUrl = ''}) =>
    requestFunction({
      url: url || deleteUrl,
      payload,
      params,
      headers: headerOptions,
      baseUrl,
    });
}
