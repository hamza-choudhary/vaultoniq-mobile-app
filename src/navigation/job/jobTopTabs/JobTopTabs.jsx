import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

const TopTabs = createMaterialTopTabNavigator();

export default function JobTopTabs() {
  return (
    <TopTabs.Navigator
      initialRouteName={ROUTES.JOB_DETAIL_OVERVIEW}
      tabBar={props => <JobTopTabsList {...props} />}>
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
