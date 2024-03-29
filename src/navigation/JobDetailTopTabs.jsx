import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import JobDetailTopBar from '../components/jobList/JobDetailTopBar';
import {ROUTES} from '../constants/routes';
import CarPhotosScreen from '../screens/JobDetailScreens/CarPhotosScreen';
import EstimateScreen from '../screens/JobDetailScreens/EstimateScreen';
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
      />
      <TopTabs.Screen
        name={ROUTES.JOB_DETAIL_VEHICLE}
        component={VehicleScreen}
      />
      <TopTabs.Screen
        name={ROUTES.JOB_DETAIL_OPTIONS}
        component={OptionScreen}
      />
      <TopTabs.Screen
        name={ROUTES.JOB_DETAIL_PHOTOS}
        component={CarPhotosScreen}
      />
      <TopTabs.Screen
        name={ROUTES.JOB_DETAIL_ESTIMATE}
        component={EstimateScreen}
      />
    </TopTabs.Navigator>
  );
}
