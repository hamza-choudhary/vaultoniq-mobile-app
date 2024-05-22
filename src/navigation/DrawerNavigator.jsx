import {createDrawerNavigator} from '@react-navigation/drawer';
import {ROUTES} from '../constants/routes';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import InstructionsScreen from '../screens/InstructionsScreen';
import CarPhotosScreen from '../screens/JobDetailScreens/CarPhotosScreen';
import VehicleConditions from '../screens/JobDetailScreens/VehicleConditions';
import TechPayAnalysisScreen from '../screens/TechPay/TechPayAnalysisScreen';
import TechPayScreen from '../screens/TechPay/TechPayScreen';
import AddNotesScreen from '../screens/batchingScreens/AddNotesScreen';
import ReviewScreen from '../screens/batchingScreens/ReviewScreen';
import TimerScreen from '../screens/batchingScreens/TimerScreen';
import {COLORS} from '../utils/ui-constants';
import JobDetailTopTabs from './JobDetailTopTabs';
import JobListStack from './jobListNavigations/JobListStack';
import LocationScreen from '../screens/Location/LocationScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {backgroundColor: COLORS.BG_DARK},
        headerTitleStyle: {color: COLORS.WHITE},
      }}
      initialRouteName={ROUTES.JOB_LIST_STACK}>
      <Drawer.Screen
        options={{headerShadowVisible: false}}
        name={ROUTES.JOB_LIST_STACK}
        component={JobListStack}
      />
      {/* FIXME: Remove following Drawer.Screen */}
      <Drawer.Screen
        name={ROUTES.VEHICLE_CONDITIONS}
        component={VehicleConditions}
      />
      <Drawer.Screen
        name={ROUTES.JOB_DETAIL_TOP_TABS}
        component={JobDetailTopTabs}
      />
      <Drawer.Screen name={ROUTES.ADD_NOTES} component={AddNotesScreen} />
      <Drawer.Screen
        name={ROUTES.JOB_DETAIL_PHOTOS}
        component={CarPhotosScreen}
      />
      <Drawer.Screen name={ROUTES.INSTRUCTION} component={InstructionsScreen} />
      <Drawer.Screen name={ROUTES.REVIEW} component={ReviewScreen} />
      <Drawer.Screen name={ROUTES.TIMER} component={TimerScreen} />
      <Drawer.Screen name={ROUTES.LOCATION} component={LocationScreen} />
      <Drawer.Screen name={ROUTES.TECH_PAY} component={TechPayScreen} />
      <Drawer.Screen
        name={ROUTES.TECH_PAY_ANALYSIS}
        component={TechPayAnalysisScreen}
      />
      <Drawer.Screen
        name={ROUTES.ANALYTICS_SCREEN}
        component={AnalyticsScreen}
      />
    </Drawer.Navigator>
  );
}
