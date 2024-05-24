import {ROUTES} from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  JobList,
  Notes,
  Overview,
  Parts,
  Phases,
  Photos,
  QualityControl,
  Review,
  TechPay,
  Timer,
} from '@screens/index';
import {JobTopTabs} from './JobTopTabs';

const Stack = createNativeStackNavigator();

export function JobStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.JOB_LIST}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name={ROUTES.JOB_TOP_TABS} component={JobTopTabs} />
      {/* FIXME: try to comment following routes and check if they stilll couse they already are in toptabs */}
      <Stack.Screen name={ROUTES.JOB_LIST} component={JobList} />
      {/* <Stack.Screen name={ROUTES.OVERVIEW} component={Overview} />
      <Stack.Screen name={ROUTES.PHOTOS} component={Photos} />
      <Stack.Screen name={ROUTES.TIMER} component={Timer} />
      <Stack.Screen name={ROUTES.PARTS} component={Parts} />
      <Stack.Screen name={ROUTES.PHASES} component={Phases} />
      <Stack.Screen name={ROUTES.NOTES} component={Notes} />
      <Stack.Screen name={ROUTES.QUALITY_CONTROL} component={QualityControl} />
      <Stack.Screen name={ROUTES.TECH_PAY} component={TechPay} />
      <Stack.Screen name={ROUTES.REVIEW} component={Review} /> */}
    </Stack.Navigator>
  );
}
