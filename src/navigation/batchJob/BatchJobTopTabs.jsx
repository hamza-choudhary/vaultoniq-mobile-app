import {ErrorContainer, LoadingSpinner, NoDataFound} from '@common/components';
import {BATCH_DEPARTMENT_REFINISH, COLORS, MESSAGES} from '@constants';
import {TASK_FINISHED} from '@constants/general';
import {TopBarList} from '@navigation/components/TopBarList';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {BatchJobs} from '@screens';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {StyleSheet} from 'react-native';
const TopTabs = createMaterialTopTabNavigator();

export function BatchJobTopTabs() {
  const {
    isError: isTopTabListError,
    isLoading: isTopTabListLoading,
    data: topTabsData,
  } = useGetQuery(
    QUERY_KEYS.GET_BATCH_TOP_TABS,
    API_ENDPOINTS.GET_BATCH_TOP_TABS,
  );
  const {
    isLoading: isJobListLoading,
    isError: isJobListError,
    data: jobListData,
  } = useGetQuery(QUERY_KEYS.GET_JOB_LIST, API_ENDPOINTS.GET_JOB_LIST);

  const topTabsList = topTabsData?.data || [];
  const jobList = jobListData?.data?.results || [];

  function getFilteredJobs(name) {
    return jobList?.filter(item => {
      const taskIdx = item?.tasks.findIndex(
        ({progress_status}) => progress_status !== TASK_FINISHED,
      );
      if (taskIdx === -1) {
        return false;
      }
      return item?.tasks[taskIdx]?.step?.name === name;
    });
  }

  if (isTopTabListError || isJobListError) {
    return <ErrorContainer />;
  }

  if (isTopTabListLoading || isJobListLoading) {
    return <LoadingSpinner isLoading={true} style={styles.loadingSpinner} />;
  }

  if (topTabsList.length === 0 || jobList.length === 0) {
    return <NoDataFound message={MESSAGES.NO_JOBS_FOUND} />;
  }

  const topTabsListFiltered = topTabsList.filter(
    ({department_name}) => department_name === BATCH_DEPARTMENT_REFINISH,
  );

  return (
    <TopTabs.Navigator tabBar={props => <TopBarList {...props} />}>
      {topTabsListFiltered.map(({id, display_name, name}) => {
        const filteredJobs = getFilteredJobs(name);
        return (
          <TopTabs.Screen
            key={id}
            name={`${display_name}TabScreen`}
            component={BatchJobs}
            options={{tabBarLabel: display_name}}
            initialParams={{jobs: filteredJobs}}
          />
        );
      })}
    </TopTabs.Navigator>
  );
}

const styles = StyleSheet.create({
  loadingSpinner: {
    backgroundColor: COLORS.BG_BASE,
  },
});
