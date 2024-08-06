import {ROUTES} from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Efficiency, TechPayBulk} from '@screens';
import {AnalyticsTopTabs} from './AnalyticsTopTabs';

const Stack = createNativeStackNavigator();

export function AttendanceStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.ANALYTICS_TOP_TABS}
      screenOptions={{headerShown: false}}>
      <Stack.Screen
        name={ROUTES.ANALYTICS_TOP_TABS}
        component={AnalyticsTopTabs}
      />
      <Stack.Screen name={ROUTES.EFFICIENCY} component={Efficiency} />
      <Stack.Screen name={ROUTES.TECH_PAY_BULK} component={TechPayBulk} />
    </Stack.Navigator>
  );
}
