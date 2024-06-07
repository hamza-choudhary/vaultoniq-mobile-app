import {ROUTES} from '@constants';
import {bottomNavConfig} from '@navigation/components/bottomNavConfig';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useNavigation} from '@react-navigation/native';
import {QR} from '@screens';
import {DrawerNavigator} from './DrawerNavigator';
import {AnalyticsStack} from './analytics/AnalyticsStack';
import {BatchJobStack} from './batchJob/BatchJobStack';
import {Location} from '@screens/index';
import ROSeach from '@screens/ROSeach/ROSearch';

const BottomTab = createBottomTabNavigator();

export function BottomNavigator() {
  const navigation = useNavigation();

  return (
    <BottomTab.Navigator
      screenOptions={({route}) => bottomNavConfig(route)}
      initialRouteName={ROUTES.JOB_STACK}>
      <BottomTab.Screen
        name={ROUTES.DRAWER_NAVIGATOR}
        component={DrawerNavigator}
        listeners={{
          tabPress: e => {
            e.preventDefault();
            // Reset the JobStack to the initial route (JobList)
            navigation.navigate(ROUTES.JOB_STACK, {screen: ROUTES.JOB_LIST});
          },
        }}
      />
      <BottomTab.Screen
        name={ROUTES.BATCH_JOB_STACK}
        component={BatchJobStack}
      />
      <BottomTab.Screen name={ROUTES.RO_SEARCH} component={ROSeach} />
      <BottomTab.Screen name={ROUTES.LOCATION} component={Location} />
      <BottomTab.Screen
        name={ROUTES.ANALYTICS_STACK}
        component={AnalyticsStack}
      />
    </BottomTab.Navigator>
  );
}
