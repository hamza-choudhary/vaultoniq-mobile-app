import {ROUTES} from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {JobList} from '@screens';
import {JobTopTabs} from './JobTopTabs';
import {Review} from '@screens/index';

const Stack = createNativeStackNavigator();

export function JobStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.JOB_LIST}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name={ROUTES.JOB_TOP_TABS} component={JobTopTabs} />
      {/* FIXME: try to comment following routes and check if they stilll couse they already are in toptabs */}
      <Stack.Screen name={ROUTES.JOB_LIST} component={JobList} />
      <Stack.Screen name={ROUTES.REVIEW} component={Review} />
    </Stack.Navigator>
  );
}
