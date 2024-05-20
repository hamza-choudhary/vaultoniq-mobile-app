import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import JobDetailTopBar from '../components/jobDetail/JobDetailTopBar';
import {ROUTES} from '../constants/routes';
import {TAB} from '../constants/tab-names';
import CarPhotosScreen from '../screens/JobDetailScreens/CarPhotosScreen';
import EstimateScreen from '../screens/JobDetailScreens/EstimateScreen';
import JobDetailPartsScreen from '../screens/JobDetailScreens/JobDetailPartsScreen';
import OptionScreen from '../screens/JobDetailScreens/OptionScreen';
import OverviewScreen from '../screens/JobDetailScreens/OverviewScreen';
import VehicleScreen from '../screens/JobDetailScreens/VehicleScreen';

const TopTabs = createMaterialTopTabNavigator();

export default function JobDetailTopTabs() {
  return (
    <TopTabs.Navigator
      initialRouteName={ROUTES.JOB_DETAIL_OVERVIEW}
      tabBar={props => <JobDetailTopBar {...props} />}>
      <TopTabs.Screen
        name={ROUTES.JOB_DETAIL_OVERVIEW}
        component={OverviewScreen}
        options={{tabBarLabel: TAB.OVERVIEW_SCREEN}}
      />
      <TopTabs.Screen
        name={ROUTES.JOB_DETAIL_VEHICLE}
        component={VehicleScreen}
        options={{tabBarLabel: TAB.VEHICLE_SCREEN}}
      />
      <TopTabs.Screen
        name={ROUTES.JOB_DETAIL_OPTIONS}
        component={OptionScreen}
        options={{tabBarLabel: TAB.OPTION_SCREEN}}
      />
      <TopTabs.Screen
        name={ROUTES.JOB_DETAIL_PHOTOS}
        component={CarPhotosScreen}
        options={{tabBarLabel: TAB.PHOTOS_SCREEN}}
      />
      <TopTabs.Screen
        name={ROUTES.JOB_DETAIL_PARTS}
        component={JobDetailPartsScreen}
        options={{tabBarLabel: TAB.PARTS_SCREEN}}
      />
      <TopTabs.Screen
        name={ROUTES.JOB_DETAIL_ESTIMATE}
        component={EstimateScreen}
        options={{tabBarLabel: TAB.ESTIMATE_SCREEN}}
      />
    </TopTabs.Navigator>
  );
}
