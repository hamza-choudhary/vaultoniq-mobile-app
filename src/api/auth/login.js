import {API_ROUTES, performPostRequest} from '@services';

export async function loginRequest(username, password) {
  return performPostRequest({
    url: API_ROUTES.AUTH.LOGIN,
    payload: {username, password},
  });
}
