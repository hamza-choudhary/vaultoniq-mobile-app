import {ROUTES} from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Attendance, JobList} from '@screens';
import {Review} from '@screens/index';
import {JobTopTabs} from './JobTopTabs';

const Stack = createNativeStackNavigator();

export function JobStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.JOB_LIST}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name={ROUTES.JOB_TOP_TABS} component={JobTopTabs} />
      {/* FIXME: try to comment following routes and check if they stilll couse they already are in toptabs */}
      <Stack.Screen name={ROUTES.JOB_LIST} component={Attendance} />
      <Stack.Screen name={ROUTES.REVIEW} component={Review} />
    </Stack.Navigator>
  );
}
