import {ATTENDANCE_TAB_LABELS, ROUTES} from '@constants';
import {TopBarList} from '@navigation/components/TopBarList';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {Attendance, TechnicianTimer} from '@screens';
const TopTabs = createMaterialTopTabNavigator();

export function AttendanceTopTabs() {
  return (
    <TopTabs.Navigator tabBar={TopBarList}>
      <TopTabs.Screen
        name={ROUTES.TECHNICIAN_TIMER}
        component={TechnicianTimer}
        options={{tabBarLabel: ATTENDANCE_TAB_LABELS.TECHNICIAN_TIMER}}
      />
      <TopTabs.Screen
        name={ROUTES.ATTENDANCE}
        component={Attendance}
        options={{tabBarLabel: ATTENDANCE_TAB_LABELS.ATTENDANCE}}
      />
    </TopTabs.Navigator>
  );
}
