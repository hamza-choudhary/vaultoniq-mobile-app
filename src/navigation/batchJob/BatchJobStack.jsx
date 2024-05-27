import {ROUTES} from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {BatchJobs} from '@screens';
import {BatchJobTopTabs} from './BatchJobTopTabs';

const Stack = createNativeStackNavigator();

export function BatchJobStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.BATCH_JOB_TOP_TABS}
      screenOptions={{headerShown: false}}>
      <Stack.Screen
        name={ROUTES.BATCH_JOB_TOP_TABS}
        component={BatchJobTopTabs}
      />
      {/* FIXME: try to comment following routes and check if they stilll couse they already are in toptabs */}
      <Stack.Screen name={ROUTES.BATCH_JOB} component={BatchJobs} />
    </Stack.Navigator>
  );
}
