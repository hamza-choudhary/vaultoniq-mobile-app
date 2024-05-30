export const API_ENDPOINTS = {
  LOGIN: '/auth/token/',
  GET_JOB_LIST: '/tasks/jobs/',
  GET_JOB_DETAIL: id => `/tasks/jobs/${id}/`,
};
