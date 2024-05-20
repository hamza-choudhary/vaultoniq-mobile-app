import {performPostRequest} from '../../service/apiClient';
import {API_ROUTES} from '../../service/apiRoutes';

export async function loginRequest(username, password) {
  return performPostRequest({
    url: API_ROUTES.AUTH.LOGIN,
    payload: {username, password},
  });
}
