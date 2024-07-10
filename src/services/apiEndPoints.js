export const API_ENDPOINTS = {
  LOGIN: '/auth/token/',
  GET_JOB_LIST: '/tasks/jobs/',
  GET_CLOCKED_JOB_LIST: '/tasks/clock/job-list/',
  GET_JOB_DETAIL: id => `/tasks/jobs/${id}/`,
  GET_BATCH_TOP_TABS: '/tasks/steps/',
  GET_TECH_PAYMENTS: '/tasks/tech-payments/',
  GET_WORK_SESSION: task_id => `/tasks/${task_id}/work-sessions/`,
  GET_JOB_INTAKES: job_id => `/tasks/jobs/${job_id}/lead_intake/`,
  UPDATE_JOB_INTAKE: (job_id, id) => `/tasks/jobs/${job_id}/lead_intake/${id}/`,
  CREATE_COMMENT: task_id => `/tasks/${task_id}/comments/`,
  POST_JOB_PHOTOS: task_id => `/tasks/${task_id}/labeled-media/`,
  DELETE_PHOTO: ({taskId, imgId}) => `/tasks/${taskId}/media/${imgId}/`,
  CREATE_WORK_SESSION: task_id => `/tasks/${task_id}/work-sessions/`,
  UPDATE_WORK_SESSION: (task_id, id) =>
    `/tasks/${task_id}/work-sessions/${id}/`,
  POST_BATCH_WORK_SESSION: '/tasks/batch-work-session/',
  GET_USER: userId => `/technicians/${userId}/`,
  GET_QUALITY_CHECKLIST: taskId => `/tasks/${taskId}/checklist/qc/`,
  PUT_QUALITY_CHECKLIST: (taskId, itemId) =>
    `/tasks/${taskId}/checklist/${itemId}/update_item_status/`,
  POST_RESET_TIMER: taskId => `/tasks/clock/reset-timer/${taskId}/`,
  POST_MANUAL_TIMER: taskId => `/tasks/clock/manual-timer/${taskId}/`,
};
