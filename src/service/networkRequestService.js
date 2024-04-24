import {useEffect, useState} from 'react';

import {
  performDeleteRequest,
  performGetRequest,
  performPatchRequest,
  performPostRequest,
  performPutRequest,
} from './apiClient';

export function useGet({url, queryParams}) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await performGetRequest({url, queryParams, signal});
        setData(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      abortController.abort();
    };
  }, [url, queryParams]);

  return {data, error, isLoading};
}

function useRequest(requestFunction) {
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const performRequest = async ({url, payload, params}) => {
    setIsLoading(true);
    try {
      const response = await requestFunction({url, payload, params});
      setIsLoading(false);
      return response.data;
    } catch (err) {
      setError(err);
      setIsLoading(false);
    }
  };

  return {
    error,
    isLoading,
    performRequest,
  };
}

export function usePost() {
  return useRequest(performPostRequest);
}

export function usePut() {
  return useRequest(performPutRequest);
}

export function usePatch() {
  return useRequest(performPatchRequest);
}

export function useDelete() {
  return useRequest(performDeleteRequest);
}
