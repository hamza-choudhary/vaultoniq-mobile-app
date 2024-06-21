import {ErrorContainer, LoadingSpinner, NoDataFound} from '@common/components';
import {useBatchJobs} from '@common/hooks';
import {MESSAGES} from '@constants';
import {BatchJobProvider} from '@contexts';
import {TopBarList} from '@navigation/components/TopBarList';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {BatchJobs} from '@screens';
const TopTabs = createMaterialTopTabNavigator();

export function BatchJobTopTabs() {
  return (
    <BatchJobProvider>
      <TopTabsNavigator />
    </BatchJobProvider>
  );
}

function TopTabsNavigator() {
  const {isLoading, isError, jobs, topTabsList} = useBatchJobs();

  if (isLoading) {
    return <LoadingSpinner isLoading={true} hasBackground />;
  }

  if (isError) {
    return <ErrorContainer />;
  }

  if (topTabsList.length === 0 || !jobs) {
    return <NoDataFound message={MESSAGES.NO_JOBS_FOUND} />;
  }
  return (
    <TopTabs.Navigator tabBar={props => <TopBarList {...props} />}>
      {topTabsList.map(({id, display_name, name}) => (
        <TopTabs.Screen
          key={id}
          name={`${display_name}TabScreen`}
          component={BatchJobs}
          options={{tabBarLabel: display_name}}
          initialParams={{screenName: name}}
        />
      ))}
    </TopTabs.Navigator>
  );
}
