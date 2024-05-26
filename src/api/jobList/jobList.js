import {MESSAGES} from '../../constants/messages';
import {performGetRequest} from '../../services/apiClient';
import {API_ROUTES} from '../../services/apiRoutes';

export async function getJobListRequest(cancelToken) {
  try {
    return await performGetRequest({
      url: API_ROUTES.GET_JOB_LIST,
      cancelToken,
    });
  } catch (error) {
    throw new Error(MESSAGES.ERRORS.API);
  }
}

export async function getJobDetailsRequest(jobId, cancelToken) {
  try {
    return await performGetRequest({
      url: API_ROUTES.GET_JOB_DETAIL(jobId),
      cancelToken,
    });
  } catch (error) {
    throw new Error(MESSAGES.ERRORS.API);
  }
}
