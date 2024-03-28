import {createDrawerNavigator} from '@react-navigation/drawer';
import JobListScreen from '../screens/JobListScreen';
import {Text} from 'react-native';
import AddNotesScreen from '../screens/AddNotesScreen';
import ReviewScreen from '../screens/ReviewScreen';

const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="JobListScreen" component={JobListScreen} />
      <Drawer.Screen name="AddNotesScreen" component={AddNotesScreen} />
      <Drawer.Screen name="ReviewScreen" component={ReviewScreen} />
    </Drawer.Navigator>
  );
}

export default DrawerNavigator;
