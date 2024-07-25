import {COLORS, DRAWER_LABELS, ROUTES} from '@constants';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {JobTracker, Profile} from '@screens';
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
          drawerLabel: DRAWER_LABELS.JOB_TRACING,
          drawerIcon: JobTrackingIcon,
          headerTitle: DRAWER_LABELS.JOB_TRACING,
        }}
        name={ROUTES.JOB_TRACKING}
        component={JobTracker}
      />
    </Drawer.Navigator>
  );
}

function ProfileIcon() {
  return (
    <IonIcon name="person-circle-outline" size={24} color={COLORS.LIGHT_GREY} />
  );
}
function JobTrackingIcon() {
  return <IonIcon name="briefcase" size={24} color={COLORS.LIGHT_GREY} />;
}
