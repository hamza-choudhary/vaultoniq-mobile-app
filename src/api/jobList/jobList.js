import {MESSAGES} from '../../constants/messages';
import {performGetRequest} from '../../service/apiClient';
import {API_ROUTES} from '../../service/apiRoutes';

export async function getJobListRequest(cancelToken) {
  try {
    return await performGetRequest({
      url: API_ROUTES.GET_JOB_LIST,
      cancelToken,
    });
  } catch (error) {
    // FIXME: how the errors are sent by API
    throw new Error(error.response?.data?.message || MESSAGES.ERRORS.API);
  }
}
