import {LoadingSpinner} from '@common/components';
import {COLORS, ROUTES} from '@constants';
import {bottomNavConfig} from '@navigation/components/bottomNavConfig';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useNavigation} from '@react-navigation/native';
import {QR} from '@screens';
import {StyleSheet} from 'react-native';
import {DrawerNavigator} from './DrawerNavigator';
import {AnalyticsStack} from './analytics/AnalyticsStack';
import {BatchJobStack} from './batchJob/BatchJobStack';

const BottomTab = createBottomTabNavigator();

export function BottomNavigator() {
  const navigation = useNavigation();

  // if (true) {
  //   return <LoadingSpinner isLoading={true} style={styles.loadingSpinner} />;
  // }

  //create a context with a custom hook and use that hook to get data in batchjobstack + job list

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
      <BottomTab.Screen name={ROUTES.QR} component={QR} />
      <BottomTab.Screen
        name={ROUTES.ANALYTICS_STACK}
        component={AnalyticsStack}
      />
    </BottomTab.Navigator>
  );
}

const styles = StyleSheet.create({
  loadingSpinner: {
    backgroundColor: COLORS.BG_BASE,
  },
});
