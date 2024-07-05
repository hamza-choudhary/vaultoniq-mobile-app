export const QUERY_KEYS = {
  GET_JOB_LIST: 'jobListKey',
  GET_CLOCKED_JOB_LIST: 'clockedJobListKey',
  GET_JOB_DETAIL: id => `jobDetailKey-${id}`,
  GET_BATCH_TOP_TABS: 'batchJobTopTabsKey',
  GET_TECH_PAYMENTS: 'getTechPaymentsKey',
  GET_WORK_SESSION: taskId => `workSessionKey-${taskId}`,
  GET_JOB_INTAKES: jobId => `jobIntakesKey-${jobId}`,
  GET_USER: userId => `userProfileKey-${userId}`,
  GET_QUALITY_CHECKLIST: taskId => `qualityChecklistKey-${taskId}`,
};
