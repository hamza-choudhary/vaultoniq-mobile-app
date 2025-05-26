export const API_ENDPOINTS = {
  LOGIN: '/auth/token/',
  GET_JOB_LIST: '/tasks/jobs/',
  GET_CLOCKED_JOB_LIST: '/tasks/clock/job-list/',
  GET_JOB_DETAIL: id => `/tasks/jobs/${id}/`,
  GET_BATCH_TOP_TABS: '/tasks/steps/',
  GET_TECH_PAYMENTS: '/tasks/tech-payments/',
  GET_WORK_SESSION: task_id => `/tasks/${task_id}/work-sessions/`,
  GET_JOB_INTAKE: jobId => `/tasks/jobs/${jobId}/lead_intake/`,
  POST_JOB_INTAKE: jobId => `/tasks/jobs/${jobId}/lead_intake/`,
  PUT_JOB_INTAKE: (jobId, intakeId) =>
    `/tasks/jobs/${jobId}/lead_intake/${intakeId}/`,
  POST_JOB_PHOTOS: task_id => `/tasks/${task_id}/labeled-media/`,
  DELETE_PHOTO: ({taskId, imgId}) => `/tasks/${taskId}/media/${imgId}/`,
  CREATE_WORK_SESSION: task_id => `/tasks/${task_id}/work-sessions/`,
  UPDATE_WORK_SESSION: (task_id, id) =>
    `/tasks/${task_id}/work-sessions/${id}/`,
  POST_BATCH_WORK_SESSION: '/tasks/batch-work-session/',
  GET_USER: userId => `/technicians/${userId}/`,
  GET_QUALITY_CHECKLIST: taskId => `/tasks/${taskId}/checklist/qc/`,
  PUT_QUALITY_CHECKLIST: (taskId, itemId) =>
    `/tasks/${taskId}/checklist/${itemId}/qc/`,
  POST_RESET_TIMER: taskId => `/tasks/clock/reset-timer/${taskId}/`,
  POST_MANUAL_TIMER: taskId => `/tasks/clock/manual-timer/${taskId}/`,
  GET_JOB_TIME: jobId => `/tasks/jobs/${jobId}/status/`,
  PUT_JOB: jobId => `/tasks/jobs/${jobId}/`,
  GET_SEARCH: '/tasks/job-search/',
  PATCH_LOCATION: jobId => `/tasks/jobs/${jobId}/lot/`,
  GET_LOCATION: jobId => `/tasks/jobs/${jobId}/lot/`,
  DELETE_DAMAGED_AREA: jobId => `/tasks/jobs/${jobId}/da/bulk_delete/`,
  GET_PHASES: jobId => `/tasks/jobs/${jobId}/phases/`,
  GET_PHASE_DETAIL: ({jobId, taskId}) =>
    `/tasks/jobs/${jobId}/phases/${taskId}/`,
  GET_ATTENDANCE: '/technicians/working-hours/',
  POST_ATTENDANCE: '/technicians/working-hours/',
  GET_MISCELLANEOUS: '/technicians/miscellaneous-work/filter/',
  POST_MISCELLANEOUS: '/technicians/miscellaneous-work/',
  PUT_ADD_MISCELLANEOUS_ENTRY: workId =>
    `/technicians/miscellaneous-work/${workId}/add-entry/`,
  PUT_EDIT_MISCELLANEOUS_ENTRY: ({workId, sessionId}) =>
    `/technicians/miscellaneous-work/${workId}/entry/${sessionId}/`,
  GET_TECHNICIANS: '/technicians/technician-search/',
  POST_ASSIST_INVITE: '/technicians/assistance-requests/',
  GET_ASSIST_REQUESTS: '/technicians/assistance-requests/user_requests/',
  PATCH_ASSISTANCE_REQUEST: reqId =>
    `/technicians/assistance-requests/${reqId}/`,
  GET_BATCH_JOBS: '/tasks/clock/job-list/steps/',
  PATCH_MISCELLANEOUS: reqId => `/technicians/miscellaneous-work/${reqId}/`,
  DELETE_MULTIPLE_PHOTOS: taskId => `/tasks/${taskId}/media/bulk-delete/`,
  POST_QC_PDF_REPORT: taskId => `tasks/${taskId}/generate_pdf`
};