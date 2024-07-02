export const QUERY_KEYS = {
  GET_JOB_LIST: 'jobListKey',
  GET_CLOCKED_JOB_LIST: 'clockedJobListKey',
  GET_JOB_DETAIL: id => `jobDetailKey-${id}`,
  GET_BATCH_TOP_TABS: 'batchJobTopTabsKey',
  GET_TECH_PAYMENTS: 'getTechPaymentsKey',
  GET_WORK_SESSION: task_id => `workSessionKey-${task_id}`,
  GET_JOB_INTAKES: job_id => `jobIntakesKey-${job_id}`,
  GET_USER: userId => `userProfileKey-${userId}`,
};
