import {performPostRequest} from '../../services/apiClient';
import {API_ROUTES} from '../../services/apiRoutes';

export async function loginRequest(username, password) {
  return performPostRequest({
    url: API_ROUTES.AUTH.LOGIN,
    payload: {username, password},
  });
}
