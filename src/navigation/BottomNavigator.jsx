import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {ROUTES} from '../constants/routes';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import PartsScreen from '../screens/PartsScreen';
import {bottomNavConfig} from '../utils/bottomNavConfig';
// import DrawerNavigator from './DrawerNavigator';
import DrawerNavigator from './DrawerNavigator';
import QRScreen from '../screens/jobListScreens/QRScreen';

const BottomTab = createBottomTabNavigator();

export default function BottomNavigator() {
  return (
    <BottomTab.Navigator
      screenOptions={({route}) => bottomNavConfig(route)}
      initialRouteName={ROUTES.JOB_LIST_STACK}
      >
      {/* FIXME: Ask: where to put drawer in Home or in Bottom Tabs */}
      <BottomTab.Screen
        name={ROUTES.DRAWER_NAVIGATOR}
        component={DrawerNavigator}
      />
      <BottomTab.Screen name={ROUTES.QR} component={QRScreen} />
      <BottomTab.Screen name={ROUTES.PARTS} component={PartsScreen} />
    </BottomTab.Navigator>
  );
}
