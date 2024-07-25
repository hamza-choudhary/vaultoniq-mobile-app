export const QUERY_KEYS = {
  GET_JOB_LIST: ['jobs', 'list'],
  GET_CLOCKED_JOB_LIST: ['jobs', 'clocked'],
  GET_JOB_DETAIL: id => ['jobs', 'detail', id],
  GET_BATCH_TOP_TABS: ['batch', 'topTabs'],
  GET_TECH_PAYMENTS: ['techPayments'],
  GET_WORK_SESSION: taskId => ['workSession', taskId],
  GET_JOB_INTAKE: jobId => ['jobs', 'intake', jobId],
  GET_USER: userId => ['user', userId],
  GET_QUALITY_CHECKLIST: taskId => ['qualityChecklist', taskId],
  GET_JOB_TIME: jobId => ['jobs', 'time', jobId],
  GET_SEARCH: ({query, source = 0}) => ['jobSearch', source, query],
  GET_LOCATION: jobId => ['location', 'lot', jobId],
};
