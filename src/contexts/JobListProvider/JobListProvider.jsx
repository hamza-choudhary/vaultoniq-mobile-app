// import {JobListContext} from '@contexts';
// import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
// import PropTypes from 'prop-types';

// export function JobListProvider({children}) {
//   // const {isLoading, isError, data} = useGetQuery(
//   //   QUERY_KEYS.GET_JOB_LIST,
//   //   API_ENDPOINTS.GET_JOB_LIST,
//   // );

//   const jobList = data?.data?.results || [];

//   return (
//     <JobListContext.Provider
//       value={{
//         isLoading,
//         isError,
//         data: jobList,
//       }}>
//       {children}
//     </JobListContext.Provider>
//   );
// }

// JobListProvider.propTypes = {
//   children: PropTypes.object,
// };
