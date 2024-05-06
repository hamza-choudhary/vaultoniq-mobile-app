import axios from 'axios';
import {API_ROUTES} from './apiRoutes';

const getUrl = relativeUrl => `${API_ROUTES.ROOT}${relativeUrl}`;

export const performGetRequest = ({url, params = {}, signal}) =>
  axios.get(getUrl(url), {params, signal});

export const performPostRequest = ({url, payload = {}, params = {}}) =>
  axios.post(getUrl(url), payload, {params});

export const performPutRequest = (url, payload = {}, params = {}) =>
  axios.put(getUrl(url), payload, {params});

export const performPatchRequest = (url, payload = {}, params = {}) =>
  axios.patch(getUrl(url), payload, {params});

export const performDeleteRequest = (url, payload = {}, params = {}) =>
  axios.delete(getUrl(url), payload, {params});
