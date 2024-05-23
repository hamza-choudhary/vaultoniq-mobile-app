import {ROUTES} from '@constants';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {QR} from '@screens';
import {bottomNavConfig} from '@utils';
import DrawerNavigator from './DrawerNavigator';
import JobStack from './job/JobStack';

const BottomTab = createBottomTabNavigator();

export default function BottomNavigator() {
  return (
    <BottomTab.Navigator
      screenOptions={({route}) => bottomNavConfig(route)}
      initialRouteName={ROUTES.JOB_LIST_STACK}>
      <BottomTab.Screen
        name={ROUTES.DRAWER_NAVIGATOR}
        component={DrawerNavigator}
      />
      <BottomTab.Screen name={ROUTES.JOB_STACK} component={JobStack} />
      <BottomTab.Screen name={ROUTES.QR} component={QR} />
      {/* <BottomTab.Screen name={ROUTES.EFFICIENCY_STACK} component={} /> */}
    </BottomTab.Navigator>
  );
}
