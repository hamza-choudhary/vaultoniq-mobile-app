import {COLORS, ROUTES} from '@constants';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {Location} from '@screens';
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
      initialRouteName={ROUTES.JOB_STACK}>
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
        }}
        name={ROUTES.LOCATION}
        component={Location}
      />
    </Drawer.Navigator>
  );
}
