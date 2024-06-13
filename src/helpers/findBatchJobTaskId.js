import {TASK_FINISHED} from '@constants';

export function findBatchJobTaskId(tasks) {
  const taskIdx = tasks.findIndex(
    ({progress_status}) => progress_status !== TASK_FINISHED,
  );
  return tasks[taskIdx].task_id;
}
