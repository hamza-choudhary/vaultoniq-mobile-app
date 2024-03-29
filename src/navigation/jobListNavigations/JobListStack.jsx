import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ROUTES} from '../../constants/routes';
import AddNotesScreen from '../../screens/jobListScreens/AddNotesScreen';
import QRScreen from '../../screens/jobListScreens/QRScreen';
import ReviewScreen from '../../screens/jobListScreens/ReviewScreen';
import TimerScreen from '../../screens/jobListScreens/TimerScreen';
import JobDetailTopTabs from '../JobDetailTopTabs';
import JobListTopTabs from './JobListTopTabs';

const Stack = createNativeStackNavigator();

export default function JobListStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.JOB_LIST_TOP_TABS}
      screenOptions={{headerShown: false}}>
      <Stack.Screen
        name={ROUTES.JOB_LIST_TOP_TABS}
        component={JobListTopTabs}
      />
      {/* FIXME: ask where to put these screens */}
      <Stack.Screen name={ROUTES.TIMER} component={TimerScreen} />
      <Stack.Screen name={ROUTES.QR} component={QRScreen} />
      <Stack.Screen name={ROUTES.REVIEW} component={ReviewScreen} />
      <Stack.Screen name={ROUTES.ADD_NOTES} component={AddNotesScreen} />
      <Stack.Screen
        name={ROUTES.JOB_DETAIL_TOP_TABS}
        component={JobDetailTopTabs}
      />
    </Stack.Navigator>
  );
}
