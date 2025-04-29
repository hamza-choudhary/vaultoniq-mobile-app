import {BOTTOM_TABS_LABELS, ROUTES} from '@constants';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useNavigation} from '@react-navigation/native';
import {Location, TechPayBulk} from '@screens';
import {initializePhotoUploadService} from '@services';
import {useEffect} from 'react';
import {BatchJobStack} from './batchJob/BatchJobStack';
import {BottomTabsList} from './components/BottomTabsList';
import {DrawerNavigator} from './DrawerNavigator';

const BottomTab = createBottomTabNavigator();

export function BottomNavigator() {
  const navigation = useNavigation();

  useEffect(() => {
    initializePhotoUploadService();
  }, []);

  return (
    <BottomTab.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={ROUTES.JOB_STACK}
      tabBar={props => <BottomTabsList {...props} />}>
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
        options={{tabBarLabel: BOTTOM_TABS_LABELS.HOME}}
      />
      <BottomTab.Screen
        name={ROUTES.BATCH_JOB_STACK}
        component={BatchJobStack}
        options={{tabBarLabel: BOTTOM_TABS_LABELS.BATCH_JOBS}}
      />
      <BottomTab.Screen
        name={ROUTES.LOCATION}
        component={Location}
        options={{tabBarLabel: BOTTOM_TABS_LABELS.LOCATION}}
      />
      <BottomTab.Screen
        name={ROUTES.TECH_PAY_BULK}
        component={TechPayBulk}
        options={{tabBarLabel: BOTTOM_TABS_LABELS.ANALYTICS}}
      />
    </BottomTab.Navigator>
  );
}
