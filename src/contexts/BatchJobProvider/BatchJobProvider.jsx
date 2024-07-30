import {BATCH_DEPARTMENT_REFINISH, TASK_FINISHED} from '@constants';
import {BatchJobContext} from '@contexts';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import PropTypes from 'prop-types';
import {useCallback, useEffect, useMemo, useState} from 'react';

export function BatchJobProvider({children}) {
  const [batchJobs, setBatchJobs] = useState({});

  const {
    isError: isTopTabListError,
    isLoading: isTopTabListLoading,
    data: topTabsData,
    refetch: topTabsRefetch,
    isRefetching: isTopTabsRefetching,
  } = useGetQuery(
    QUERY_KEYS.GET_BATCH_TOP_TABS,
    API_ENDPOINTS.GET_BATCH_TOP_TABS,
  );

  const {
    isLoading: isJobListLoading,
    isError: isJobListError,
    data: jobListData,
    refetch: jobListRefetch,
    isRefetching: isJobListRefetching,
  } = useGetQuery(QUERY_KEYS.GET_JOB_LIST, API_ENDPOINTS.GET_JOB_LIST);

  const topTabsList = topTabsData?.data;

  const jobList = useMemo(() => jobListData?.data?.results, [jobListData]);

  const topTabsListFiltered = useMemo(
    () =>
      topTabsList?.filter(
        ({department_name}) => department_name === BATCH_DEPARTMENT_REFINISH,
      ),
    [topTabsList],
  );

  const getFilteredJobs = useCallback(
    name => {
      return jobList?.filter(item => {
        const taskIdx = item?.tasks?.findIndex(
          ({progress_status}) => progress_status !== TASK_FINISHED,
        );
        if (taskIdx === -1) {
          return false;
        }
        return item?.tasks[taskIdx]?.step?.name === name;
      });
    },
    [jobList],
  );

  useEffect(() => {
    const filteredJobs = topTabsListFiltered?.reduce((acc, {name}) => {
      acc[name] = getFilteredJobs(name);
      return acc;
    }, {});

    setBatchJobs(filteredJobs);
  }, [topTabsListFiltered, getFilteredJobs]);

  function activeSessionUpdateHandler(key, taskIds, status) {
    setBatchJobs(prevState => {
      const updatedJobs = prevState[key].map(job => ({
        ...job,
        tasks: job?.tasks.map(task =>
          taskIds.includes(task.task_id)
            ? {...task, has_active_session: status}
            : task,
        ),
      }));

      return {...prevState, [key]: updatedJobs};
    });
  }

  function refetch() {
    topTabsRefetch();
    jobListRefetch();
  }

  return (
    <BatchJobContext.Provider
      value={{
        isLoading: isTopTabListLoading || isJobListLoading,
        isError: isTopTabListError || isJobListError,
        jobs: batchJobs,
        topTabsList: topTabsListFiltered || [],
        activeSessionUpdateHandler,
        refetch,
        isRefetching: isJobListRefetching || isTopTabsRefetching,
      }}>
      {children}
    </BatchJobContext.Provider>
  );
}

BatchJobProvider.propTypes = {
  children: PropTypes.node,
};
