import {ROUTES} from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {JobList, Review} from '@screens';
import {JobTopTabs} from './JobTopTabs';

const Stack = createNativeStackNavigator();

export function JobStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.JOB_LIST}
      screenOptions={{headerShown: false, gestureEnabled: false}}>
      <Stack.Screen name={ROUTES.JOB_TOP_TABS} component={JobTopTabs} />
      <Stack.Screen name={ROUTES.JOB_LIST} component={JobList} />
      <Stack.Screen name={ROUTES.REVIEW} component={Review} />
    </Stack.Navigator>
  );
}
