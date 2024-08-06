import {ROUTES} from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Attendance, TechnicianTimer} from '@screens';
import {AttendanceTopTabs} from './AttendanceTopTabs';

const Stack = createNativeStackNavigator();

export function AttendanceStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.ATTENDANCE_TOP_TABS}
      screenOptions={{headerShown: false}}>
      <Stack.Screen
        name={ROUTES.ATTENDANCE_TOP_TABS}
        component={AttendanceTopTabs}
      />
      <Stack.Screen
        name={ROUTES.TECHNICIAN_TIMER}
        component={TechnicianTimer}
      />
      <Stack.Screen name={ROUTES.ATTENDANCE} component={Attendance} />
    </Stack.Navigator>
  );
}
