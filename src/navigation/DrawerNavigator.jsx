import {COLORS, ROUTES} from '@constants';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {Instructions, Location, Profile} from '@screens';
import ROSearch from '@screens/ROSeach/ROSearch';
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
          drawerLabel: 'Profile',
          drawerIcon: ProfileIcon,
        }}
        name={ROUTES.PROFILE}
        component={Profile}
      />
      <Drawer.Screen
        options={{
          headerShadowVisible: false,
          drawerLabelStyle: {color: COLORS.LIGHT_GREY},
        }}
        name={ROUTES.LOCATION}
        component={Location}
      />
      <Drawer.Screen
        options={{
          headerShadowVisible: false,
          drawerLabelStyle: {color: COLORS.LIGHT_GREY},
        }}
        name={ROUTES.INSTRUCTION}
        component={Instructions}
      />
      <Drawer.Screen
        options={{
          headerShadowVisible: false,
          drawerLabelStyle: {color: COLORS.LIGHT_GREY},
        }}
        name={ROUTES.RO_SEARCH}
        component={ROSearch}
      />
    </Drawer.Navigator>
  );
}

function ProfileIcon() {
  return (
    <IonIcon name="person-circle-outline" size={24} color={COLORS.LIGHT_GREY} />
  );
}
