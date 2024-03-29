import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {ROUTES} from '../constants/routes';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import PartsScreen from '../screens/PartsScreen';
import DrawerNavigator from './DrawerNavigator';
import JobListStack from './jobListNavigations/JobListStack';

const BottomTab = createBottomTabNavigator();

export default function BottomNavigator() {
  return (
    <BottomTab.Navigator>
      <BottomTab.Screen
        name={ROUTES.DRAWER_NAVIGATOR}
        component={DrawerNavigator}
      />
      <BottomTab.Screen name={ROUTES.JOB_LIST_STACK} component={JobListStack} />
      <BottomTab.Screen name={ROUTES.ANALYTICS} component={AnalyticsScreen} />
      <BottomTab.Screen name={ROUTES.PARTS} component={PartsScreen} />
    </BottomTab.Navigator>
  );
}
