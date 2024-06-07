import {useMutation, useQuery} from '@tanstack/react-query';
import {
  performDeleteRequest,
  performGetRequest,
  performMultipartRequest,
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

export function useDeleteMutation(onSuccess, onError) {
  //It will receive url from mutation function as it needs latest id on clicks
  return useMutation({
    mutationFn: createMutationFn(performDeleteRequest),
    onSuccess,
    onError,
  });
}

export function usePostMultipartMutation(url, onSuccess, onError) {
  return useMutation({
    mutationFn: createMutationFn(performMultipartRequest, url),
    onSuccess,
    onError,
  });
}

function createMutationFn(requestFn, url) {
  return ({payload, params = {}, deleteUrl = ''}) =>
    requestFn({url: url || deleteUrl, payload, params});
}
