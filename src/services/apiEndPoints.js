export const API_ENDPOINTS = {
  LOGIN: '/auth/token/',
  GET_JOB_LIST: '/tasks/jobs/',
  GET_JOB_DETAIL: id => `/tasks/jobs/${id}/`,
  GET_BATCH_TOP_TABS: '/tasks/steps/',
  GET_WORK_SESSION: task_id => `/tasks/${task_id}/work-sessions/`,
  CREATE_COMMENT: task_id => `/tasks/${task_id}/comments/`,
  POST_JOB_PHOTOS: task_id => `/tasks/${task_id}/labeled-media/`,
  DELETE_PHOTO: ({taskId, imgId}) => `/tasks/${taskId}/media/${imgId}/`,
};
