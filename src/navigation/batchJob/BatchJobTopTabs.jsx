import {ErrorContainer, LoadingSpinner, NoDataFound} from '@common/components';
import {useJobList} from '@common/hooks';
import {BATCH_REFINISH, COLORS} from '@constants';
import {TopBarList} from '@navigation/components/TopBarList';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {BatchJobs} from '@screens';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {StyleSheet} from 'react-native';
const TopTabs = createMaterialTopTabNavigator();

export function BatchJobTopTabs() {
  const {
    isError: isTopTabListError,
    isTopTabListLoading,
    data: topTabs,
  } = useGetQuery(
    QUERY_KEYS.GET_BATCH_TOP_TABS,
    API_ENDPOINTS.GET_BATCH_TOP_TABS,
  );
  const {
    isLoading: isJobListLoading,
    isError: isJobListError,
    data: jobList,
  } = useJobList();

  const topTabsList = topTabs?.data || [];
  // only select Refinish
  const topTabsListFiltered = topTabsList.filter(
    ({department_name}) => department_name === BATCH_REFINISH,
  );

  if (isTopTabListError || isJobListError) {
    return <ErrorContainer />;
  }

  if (isTopTabListLoading || isJobListLoading) {
    return <LoadingSpinner isLoading={true} style={styles.loadingSpinner} />;
  }

  if (
    (!isTopTabListLoading && topTabsList.length === 0) ||
    (!isJobListLoading && jobList.length === 0)
  ) {
    return <NoDataFound message="No batch jobs found" />;
  }

  //filter data for every screen

  return (
    <TopTabs.Navigator tabBar={props => <TopBarList {...props} />}>
      {topTabsListFiltered.map(({id, display_name}) => (
        <TopTabs.Screen
          key={id}
          name={`${display_name}TabScreen`}
          component={BatchJobs}
          options={{tabBarLabel: display_name}}
        />
      ))}
    </TopTabs.Navigator>
  );
}

const styles = StyleSheet.create({
  loadingSpinner: {
    backgroundColor: COLORS.BG_BASE,
  },
});
