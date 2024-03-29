import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import JobListTopBar from '../../components/joblist/JobListTopBar';
import {JOB_LIST} from '../../constants/routeConstants';
import JobListBuffScreen from '../../screens/jobListScreens/JobListBuffScreen';
import JobListPaintScreen from '../../screens/jobListScreens/JobListPaintScreen';
import JobListPrimeScreen from '../../screens/jobListScreens/JobListPrimeScreen';

const TopTabs = createMaterialTopTabNavigator();

export default function JobListTopTabs() {
  // TODO: if routes >= 4 they should go to separate routes file
  //FIXME: refactoring

  return (
    <TopTabs.Navigator tabBar={props => <JobListTopBar {...props} />}>
      <TopTabs.Screen
        name={JOB_LIST.PRIME}
        component={JobListPrimeScreen}
        options={{tabBarLabel: 'PRIME'}}
      />
      <TopTabs.Screen
        name={JOB_LIST.PAINT}
        component={JobListPaintScreen}
        options={{tabBarLabel: 'PAINT'}}
      />
      <TopTabs.Screen
        name={JOB_LIST.BUFF}
        component={JobListBuffScreen}
        options={{tabBarLabel: 'BUFF'}}
      />
    </TopTabs.Navigator>
  );
}
