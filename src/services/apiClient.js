import {ACCESS_TOKEN} from '@constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {API_ENDPOINTS} from './apiEndPoints';

export const BACKEND_SERVER = {
  API_VAULTONIQ: process.env.API_URL,
  API_CRM: process.env.API_URL_CRM,
};

async function getToken() {
  const token = await AsyncStorage.getItem(ACCESS_TOKEN);
  if (!token) {
    throw new Error('Access token not found');
  }
  return token;
}

function getAxiosInstance(baseUrl = BACKEND_SERVER.API_VAULTONIQ) {
  const instance = axios.create({
    baseURL: baseUrl || BACKEND_SERVER.API_VAULTONIQ,
  });

  instance.interceptors.request.use(
    async config => {
      //? Don't attach token if request is for login

      if (config.url === API_ENDPOINTS.LOGIN) {
        return config;
      }

      try {
        const apiToken = await getToken();
        const crmToken = process.env.API_CRM_AUTH_TOKEN;

        const token =
          baseUrl === BACKEND_SERVER.API_VAULTONIQ ? apiToken : crmToken;

        config.headers.Authorization = `Bearer ${token}`;
      } catch (error) {
        throw new Error(`Error fetching access token: ${error.message}`);
      }

      return config;
    },
    error => Promise.reject(error),
  );

  instance.interceptors.response.use(
    response => response,
    async error => {
      if (error.response?.status === 401) {
        // TODO: logout() and navigateToLogin();
      }
      return Promise.reject(error);
    },
  );

  return instance;
}

export function performGetRequest({url, params = {}, cancelToken, baseUrl}) {
  const instance = getAxiosInstance(baseUrl);
  return instance.get(url, {params, cancelToken});
}

export function performPostRequest({
  url,
  payload = {},
  params = {},
  headers = {},
  baseUrl,
}) {
  const instance = getAxiosInstance(baseUrl);
  const options = {headers, params};
  return instance.post(url, payload, options);
}

export function performPutRequest({
  url,
  payload = {},
  params = {},
  headers = {},
  baseUrl,
}) {
  const options = {headers, params};
  return getAxiosInstance(baseUrl).put(url, payload, options);
}

export function performPatchRequest({url, payload = {}, params = {}, baseUrl}) {
  const instance = getAxiosInstance(baseUrl);
  return instance.patch(url, payload, {params});
}

export function performDeleteRequest({
  url,
  payload = {},
  params = {},
  baseUrl,
}) {
  const instance = getAxiosInstance(baseUrl);
  return instance.delete(url, {data: payload, params});
}
