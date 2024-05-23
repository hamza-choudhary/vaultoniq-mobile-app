import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import JobListTopBar from '../../components/jobList/JobListTopBar';
import {ROUTES} from '../../constants/routes';
import JobListBuffScreen from '../../screens/batchJobs/JobListBuffScreen';
import JobListPaintScreen from '../../screens/batchJobs/JobListPaintScreen';
import JobListPrimeScreen from '../../screens/batchJobs/BatchJobs';

const TopTabs = createMaterialTopTabNavigator();

export default function JobListTopTabs() {
  // TODO: if routes >= 4 they should go to separate routes file
  //FIXME: refactoring

  return (
    <TopTabs.Navigator
      initialRouteName={ROUTES.JOB_LIST_PRIME}
      tabBar={props => <JobListTopBar {...props} />}>
      <TopTabs.Screen
        name={ROUTES.JOB_LIST_PRIME}
        component={JobListPrimeScreen}
        options={{tabBarLabel: 'PRIME'}}
      />
      <TopTabs.Screen
        name={ROUTES.JOB_LIST_PAINT}
        component={JobListPaintScreen}
        options={{tabBarLabel: 'PAINT'}}
      />
      <TopTabs.Screen
        name={ROUTES.JOB_LIST_BUFF}
        component={JobListBuffScreen}
        options={{tabBarLabel: 'BUFF'}}
      />
    </TopTabs.Navigator>
  );
}
