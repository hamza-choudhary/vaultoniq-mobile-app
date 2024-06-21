import {useMutation, useQuery} from '@tanstack/react-query';
import {
  performDeleteRequest,
  performGetRequest,
  performPatchRequest,
  performPostRequest,
  performPutRequest,
} from './apiClient';

export function useGetQuery(key, url, params = {}, options = {}) {
  //? in useQueryClient make sure to add key in []
  return useQuery({
    queryKey: [key],
    queryFn: () => performGetRequest({url, params}),
    ...options,
  });
}

export function usePostMutation(url, onSuccess, onError, headerOptions) {
  return useMutation({
    mutationFn: createMutationFn(performPostRequest, url, headerOptions),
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

export function usePutMutation(url, onSuccess, onError, headerOptions) {
  return useMutation({
    mutationFn: createMutationFn(performPutRequest, url, headerOptions),
    onSuccess,
    onError,
  });
}

export function useDeleteMutation(onSuccess, onError) {
  //It will receive url from mutation function as it needs latest id on clicks
  return useMutation({
    mutationFn: createMutationFn(performDeleteRequest),
    onSuccess,
    onError,
  });
}

function createMutationFn(requestFn, url, headerOptions) {
  return ({payload, params = {}, deleteUrl = ''}) =>
    requestFn({url: url || deleteUrl, payload, params, headers: headerOptions});
}
