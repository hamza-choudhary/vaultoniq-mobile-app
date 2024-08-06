import {COLORS, DRAWER_LABELS, ROUTES} from '@constants';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {Attendance, History, Profile, TechnicianTimer} from '@screens';
import IonIcon from 'react-native-vector-icons/Ionicons';
import {DrawerContainer} from './components/DrawerContainer';
import {drawerHamburger} from './components/drawerHamburger';
import {JobStack} from './job/JobStack';

const Drawer = createDrawerNavigator();

export function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={({navigation}) => ({
        headerStyle: {backgroundColor: COLORS.BG_DARK},
        headerTitleStyle: {color: COLORS.WHITE},
        headerShadowVisible: true,
        headerLeft: drawerHamburger(navigation.toggleDrawer),
        headerTitle: DRAWER_LABELS.JOB_LIST,
      })}
      initialRouteName={ROUTES.JOB_STACK}
      drawerContent={DrawerContainer}>
      <Drawer.Screen
        options={{
          headerShadowVisible: false,
          drawerItemStyle: {display: 'none'},
        }}
        name={ROUTES.JOB_STACK}
        component={JobStack}
      />
      <Drawer.Screen
        options={{
          headerShadowVisible: false,
          drawerLabelStyle: {color: COLORS.LIGHT_GREY},
          drawerLabel: DRAWER_LABELS.PROFILE,
          drawerIcon: ProfileIcon,
          headerTitle: DRAWER_LABELS.PROFILE,
        }}
        name={ROUTES.PROFILE}
        component={Profile}
      />
      <Drawer.Screen
        options={{
          headerShadowVisible: false,
          drawerLabelStyle: {color: COLORS.LIGHT_GREY},
          drawerLabel: DRAWER_LABELS.HISTORY,
          drawerIcon: HistoryIcon,
          headerTitle: DRAWER_LABELS.HISTORY,
        }}
        name={ROUTES.HISTORY}
        component={History}
      />
      <Drawer.Screen
        options={{
          headerShadowVisible: false,
          drawerLabelStyle: {color: COLORS.LIGHT_GREY},
          drawerLabel: DRAWER_LABELS.ATTENDANCE,
          drawerIcon: AttendanceIcon,
          headerTitle: DRAWER_LABELS.ATTENDANCE,
        }}
        name={ROUTES.ATTENDANCE}
        component={Attendance}
      />
      <Drawer.Screen
        options={{
          headerShadowVisible: false,
          drawerLabelStyle: {color: COLORS.LIGHT_GREY},
          drawerLabel: DRAWER_LABELS.TECHNICIAN_TIMER,
          drawerIcon: AttendanceIcon,
          headerTitle: DRAWER_LABELS.TECHNICIAN_TIMER,
        }}
        name={ROUTES.TECHNICIAN_TIMER}
        component={TechnicianTimer}
      />
    </Drawer.Navigator>
  );
}

function ProfileIcon() {
  return (
    <IonIcon name="person-circle-outline" size={24} color={COLORS.LIGHT_GREY} />
  );
}
function HistoryIcon() {
  return <IonIcon name="briefcase" size={24} color={COLORS.LIGHT_GREY} />;
}
function AttendanceIcon() {
  return (
    <IonIcon name="calendar-outline" size={24} color={COLORS.LIGHT_GREY} />
  );
}
