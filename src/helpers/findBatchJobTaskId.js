import {TASK_FINISHED} from '@constants';

export function findBatchJobTaskId(tasks, screenName) {
  const taskIdx = tasks.findIndex(
    ({progress_status, step}) =>
      progress_status !== TASK_FINISHED && step?.name === screenName,
  );
  return tasks[taskIdx].task_id;
}
