import {JobDetailContext} from '@contexts';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import PropTypes from 'prop-types';

export function JobDetailProvider({jobId, children}) {
  const {isLoading, isError, data, isRefetching, refetch} = useGetQuery(
    QUERY_KEYS.GET_JOB_DETAIL(jobId),
    API_ENDPOINTS.GET_JOB_DETAIL(jobId),
  );

  const jobDetail = data?.data || {};

  return (
    <JobDetailContext.Provider
      value={{
        isLoading,
        isError,
        data: jobDetail,
        isRefetching,
        refetch,
      }}>
      {children}
    </JobDetailContext.Provider>
  );
}

JobDetailProvider.propTypes = {
  jobId: PropTypes.number,
  children: PropTypes.object,
};
