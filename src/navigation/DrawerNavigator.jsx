import {createDrawerNavigator} from '@react-navigation/drawer';
import {ROUTES} from '../constants/routes';
import BottomNavigator from './BottomNavigator';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name={ROUTES.HOME_DRAWER} component={BottomNavigator} />
    </Drawer.Navigator>
  );
}
