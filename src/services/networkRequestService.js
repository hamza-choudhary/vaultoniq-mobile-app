import {useMutation, useQuery} from '@tanstack/react-query';

import {
  performDeleteRequest,
  performGetRequest,
  performPatchRequest,
  performPostRequest,
  performPutRequest,
} from './apiClient';

export function useGetQuery(key, url, params = {}, options = {}) {
  const requestOptions = {
    refetchOnWindowFocus: false,
    retry: false,
    ...options,
  };
  return useQuery({
    queryKey: [key, params],
    queryFn: () => performGetRequest({url, params}),
    ...requestOptions,
  });
}

export function usePostMutation(url, onSuccess, onError) {
  return useMutation({
    mutationFn: createMutationFn(performPostRequest, url),
    onSuccess,
    onError,
  });
}

export function usePatchMutation(url, onSuccess, onError) {
  return useMutation({
    mutationFn: createMutationFn(performPatchRequest, url),
    onSuccess,
    onError,
  });
}

export function usePutMutation(url, onSuccess, onError) {
  return useMutation({
    mutationFn: createMutationFn(performPutRequest, url),
    onSuccess,
    onError,
  });
}

export function useDeleteMutation(url, onSuccess, onError) {
  return useMutation({
    mutationFn: createMutationFn(performDeleteRequest, url),
    onSuccess,
    onError,
  });
}

function createMutationFn(requestFn, url) {
  return ({payload, params = {}}) => requestFn({url, payload, params});
}
