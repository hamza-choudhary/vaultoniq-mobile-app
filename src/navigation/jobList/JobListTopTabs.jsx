import {JOB_LIST_TABS_LABELS, ROUTES} from '@constants';
import {TopBarList} from '@navigation/components/TopBarList';
import {JobStack} from '@navigation/job/JobStack';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {useNavigationState} from '@react-navigation/native';
import {AdditionalJobs, AssistedJobs} from '@screens';

const TopTabs = createMaterialTopTabNavigator();

export function JobListTopTabs() {
  const currentScreen = useNavigationState(state => {
    return findLastActiveRouteName(state);
  });

  const isTopBarVisible =
    currentScreen === ROUTES.JOB_LIST_TOP_TABS ||
    currentScreen === ROUTES.JOB_LIST ||
    currentScreen === ROUTES.ADDITIONAL_JOBS ||
    currentScreen === ROUTES.ASSISTED_JOBS ||
    currentScreen === ROUTES.JOB_STACK;

  return (
    <TopTabs.Navigator
      screenOptions={{
        swipeEnabled: false,
        tabBarScrollEnabled: false,
        gestureHandlerProps: {enabled: false},
        tabBarStyle: {display: isTopBarVisible ? 'flex' : 'none'},
      }}
      tabBar={props => <TopBarList showBar={isTopBarVisible} {...props} />}
      initialRouteName={ROUTES.JOB_STACK}>
      <TopTabs.Screen
        name={ROUTES.JOB_STACK}
        component={JobStack}
        options={{tabBarLabel: JOB_LIST_TABS_LABELS.JOB_LIST}}
      />
      <TopTabs.Screen
        name={ROUTES.ADDITIONAL_JOBS}
        component={AdditionalJobs}
        options={{tabBarLabel: JOB_LIST_TABS_LABELS.ADDITIONAL_JOBS}}
      />
      <TopTabs.Screen
        name={ROUTES.ASSISTED_JOBS}
        component={AssistedJobs}
        options={{tabBarLabel: JOB_LIST_TABS_LABELS.ASSISTED_JOBS}}
      />
    </TopTabs.Navigator>
  );
}

function findLastActiveRouteName(state) {
  if (!state?.routes || !Number.isInteger(state.index)) {
    return null;
  }
  const currentRoute = state.routes[state.index];
  if (currentRoute.state) {
    return findLastActiveRouteName(currentRoute.state);
  }
  return currentRoute.name;
}
