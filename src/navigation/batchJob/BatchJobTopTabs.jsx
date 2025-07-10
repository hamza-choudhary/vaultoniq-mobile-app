import {ErrorContainer, LoadingSpinner, NoDataFound} from '@common/components';
import {BATCH_DEPARTMENT_REFINISH, MESSAGES} from '@constants';
import {TopBarList} from '@navigation/components/TopBarList';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {BatchJobs} from '@screens';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {StyleSheet} from 'react-native';

const TopTabs = createMaterialTopTabNavigator();

export function BatchJobTopTabs() {
  const {
    isError,
    isLoading,
    data: tabsRawData,
  } = useGetQuery(
    QUERY_KEYS.GET_BATCH_TOP_TABS,
    API_ENDPOINTS.GET_BATCH_TOP_TABS,
  );

  const data = tabsRawData?.data || [];

  const filteredTabs = data?.filter(
    ({department_name}) => department_name === BATCH_DEPARTMENT_REFINISH,
  );

  if (isLoading) {
    return <LoadingSpinner isLoading={true} hasBackground />;
  }

  if (isError) {
    return <ErrorContainer />;
  }

  if (filteredTabs?.length === 0) {
    return <NoDataFound message={MESSAGES.NO_JOBS_FOUND} />;
  }

  return (
    <TopTabs.Navigator
      tabBar={props => <TopBarList {...props} style={styles.customTabBar} />}>
      {filteredTabs.map(({id, name}) => (
        <TopTabs.Screen
          key={`batch-jobs-top-tabs-${id}`}
          name={`${name}TabScreen`}
          component={BatchJobs}
          options={{tabBarLabel: name}}
          initialParams={{screenName: name}}
        />
      ))}
    </TopTabs.Navigator>
  );
}

const styles = StyleSheet.create({
  customTabBar: {paddingTop: 0},
});
