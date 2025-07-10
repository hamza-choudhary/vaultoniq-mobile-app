import {COLORS, DRAWER_LABELS, ROUTES} from '@constants';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {History, Profile} from '@screens';
import IonIcon from 'react-native-vector-icons/Ionicons';
import {AttendanceStack} from './attendance/AttendanceStack';
import {DrawerContainer} from './components/DrawerContainer';
import {drawerHamburger} from './components/drawerHamburger';
import {JobListTopTabs} from './jobList/JobListTopTabs';

const Drawer = createDrawerNavigator();

export function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={({navigation}) => ({
        headerStyle: {backgroundColor: COLORS.BLACK},
        headerTitleStyle: {color: COLORS.WHITE},
        headerShadowVisible: false,
        headerLeft: drawerHamburger(navigation.toggleDrawer),
        headerTitleAlign: 'center',
        gestureEnabled: false,
      })}
      initialRouteName={ROUTES.JOB_LIST_TOP_TABS}
      drawerContent={DrawerContainer}>
      <Drawer.Screen
        options={{
          headerShadowVisible: false,
          headerTitle: DRAWER_LABELS.JOB_LIST,
          drawerItemStyle: {display: 'none'},
          headerTitleAlign: 'center',
        }}
        name={ROUTES.JOB_LIST_TOP_TABS}
        component={JobListTopTabs}
      />
      <Drawer.Screen
        options={{
          headerShadowVisible: false,
          drawerLabelStyle: {color: COLORS.LIGHT_GREY},
          drawerLabel: DRAWER_LABELS.PROFILE,
          drawerIcon: ProfileIcon,
          headerTitle: DRAWER_LABELS.PROFILE,
          headerTitleAlign: 'center',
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
          headerTitleAlign: 'center',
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
          headerTitleAlign: 'center',
        }}
        name={ROUTES.ATTENDANCE_STACK}
        component={AttendanceStack}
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
