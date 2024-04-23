import {API_ROUTES} from '../constants/apiRoutes';

export function getApiUrl(path) {
  return API_ROUTES.ROOT + path;
}
