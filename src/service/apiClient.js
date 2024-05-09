import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {ACCESS_TOKEN} from '../constants/constants';
import {API_ROUTES} from './apiRoutes';

const instance = axios.create({
  baseURL: API_ROUTES.ROOT,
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
    if (config.url === API_ROUTES.AUTH.LOGIN) {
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

export const performGetRequest = ({url, params = {}, cancelToken}) =>
  instance.get(url, {params, cancelToken});

export const performPostRequest = ({url, payload = {}, params = {}}) =>
  instance.post(url, payload, {params});

export const performPutRequest = (url, payload = {}, params = {}) =>
  instance.put(url, payload, {params});

export const performPatchRequest = (url, payload = {}, params = {}) =>
  instance.patch(url, payload, {params});

export const performDeleteRequest = (url, payload = {}, params = {}) =>
  instance.delete(url, {data: payload, params});

// import axios from 'axios';
// import {API_ROUTES} from './apiRoutes';

// const getUrl = relativeUrl => `${API_ROUTES.ROOT}${relativeUrl}`;

// export const performGetRequest = ({url, params = {}, signal}) =>
//   axios.get(getUrl(url), {params, signal});

// export const performPostRequest = ({url, payload = {}, params = {}}) =>
//   axios.post(getUrl(url), payload, {params});

// export const performPutRequest = (url, payload = {}, params = {}) =>
//   axios.put(getUrl(url), payload, {params});

// export const performPatchRequest = (url, payload = {}, params = {}) =>
//   axios.patch(getUrl(url), payload, {params});

// export const performDeleteRequest = (url, payload = {}, params = {}) =>
//   axios.delete(getUrl(url), payload, {params});
