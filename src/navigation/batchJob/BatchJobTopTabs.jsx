import {ErrorContainer, LoadingSpinner, NoDataFound} from '@common/components';
import {BATCH_REFINISH} from '@constants/general';
import {COLORS} from '@constants/ui';
import {TopBarList} from '@navigation/components/TopBarList';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {BatchJobs} from '@screens';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {StyleSheet} from 'react-native';
const TopTabs = createMaterialTopTabNavigator();

export function BatchJobTopTabs() {
  const {isError, isLoading, data} = useGetQuery(
    QUERY_KEYS.GET_BATCH_TOP_TABS,
    API_ENDPOINTS.GET_BATCH_TOP_TABS,
  );

  const topTabsList = data?.data || [];
  // only select Refinish
  const topTabsListFiltered = data?.data.filter(
    ({department_name}) => department_name === BATCH_REFINISH,
  );

  if (isError) {
    return <ErrorContainer />;
  }

  if (true) {
    return <LoadingSpinner isLoading={true} style={styles.loadingSpinner} />;
  }

  if (!isLoading && topTabsList.length === 0) {
    return <NoDataFound message="No batch jobs found" />;
  }

  // return (
  //   <TopTabs.Navigator tabBar={props => <TopBarList {...props} />}>
  //     {topTabsListFiltered.map(({id, display_name}) => (
  //       <TopTabs.Screen
  //         key={id}
  //         name={`${display_name}TabScreen`}
  //         component={BatchJobs}
  //         options={{tabBarLabel: display_name}}
  //       />
  //     ))}
  //   </TopTabs.Navigator>
  // );
}

const styles = StyleSheet.create({
  loadingSpinner: {
    backgroundColor: COLORS.BG_BASE,
  },
});
