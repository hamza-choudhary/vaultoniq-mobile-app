import {createDrawerNavigator} from '@react-navigation/drawer';

import {ROUTES} from '../constants/routes';
import InstructionsScreen from '../screens/InstructionsScreen';
import CarPhotosScreen from '../screens/JobDetailScreens/CarPhotosScreen';
import OverviewScreen from '../screens/JobDetailScreens/OverviewScreen';
import AddNotesScreen from '../screens/jobListScreens/AddNotesScreen';
import ReviewScreen from '../screens/jobListScreens/ReviewScreen';
import TimerScreen from '../screens/jobListScreens/TimerScreen';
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
      {/* FIXME: Remove following Drawer.Screen */}
      <Drawer.Screen name={ROUTES.ADD_NOTES} component={AddNotesScreen} />
      <Drawer.Screen
        name={ROUTES.JOB_DETAIL_PHOTOS}
        component={CarPhotosScreen}
      />
      <Drawer.Screen name={ROUTES.INSTRUCTION} component={InstructionsScreen} />
      <Drawer.Screen name={ROUTES.REVIEW} component={ReviewScreen} />
      <Drawer.Screen name={ROUTES.TIMER} component={TimerScreen} />
      <Drawer.Screen
        name={ROUTES.JOB_DETAIL_OVERVIEW}
        component={OverviewScreen}
      />
    </Drawer.Navigator>
  );
}
