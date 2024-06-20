import {ACCESS_TOKEN} from '@constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {API_ENDPOINTS} from './apiEndPoints';

const instance = axios.create({
  baseURL: process.env.API_URL,
});

const getToken = async () => {
  const token = await AsyncStorage.getItem(ACCESS_TOKEN);
  if (!token) {
    throw new Error('Access token not found');
  }
  return token;
};

instance.interceptors.request.use(
  async config => {
    //? Don't attach token if request is for login
    if (config.url === API_ENDPOINTS.LOGIN) {
      return config;
    }

    try {
      const token = await getToken();
      config.headers.Authorization = `Bearer ${token}`;
    } catch (error) {
      throw new Error('Error fetching access token: ' + error.message);
    }

    return config;
  },
  error => Promise.reject(error),
);

instance.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      //TODO: logout() and navigateToLogin();
    }
    return Promise.reject(error);
  },
);

export const performGetRequest = ({url, params = {}, cancelToken}) => {
  console.log(`${process.env.API_URL}${url}`);
  return instance.get(url, {params, cancelToken});
};

export const performPostRequest = ({
  url,
  payload = {},
  params = {},
  headers = {},
}) => {
  const options = {
    headers,
    params,
  };

  console.log('post url: ', url);

  return instance.post(url, payload, options);
};

export const performPutRequest = ({
  url,
  payload = {},
  params = {},
  headers = {},
}) => {
  console.log(`${process.env.API_URL}${url}`);
  const options = {
    headers,
    params,
  };
  return instance.put(url, payload, options);
};

export const performPatchRequest = ({url, payload = {}, params = {}}) =>
  instance.patch(url, payload, {params});

export const performDeleteRequest = ({url, payload = {}, params = {}}) =>
  instance.delete(url, {data: payload, params});
