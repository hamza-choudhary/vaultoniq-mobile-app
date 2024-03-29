import {createDrawerNavigator} from '@react-navigation/drawer';

import {ROUTES} from '../constants/routes';
import {COLORS} from '../utils/ui-constants';
import BottomNavigator from './BottomNavigator';
import JobListStack from './jobListNavigations/JobListStack';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {backgroundColor: COLORS.BG_DARK},
        headerTitleStyle: {color: COLORS.WHITE},
      }}>
      <Drawer.Screen name={ROUTES.JOB_LIST_STACK} component={JobListStack} />
    </Drawer.Navigator>
  );
}
