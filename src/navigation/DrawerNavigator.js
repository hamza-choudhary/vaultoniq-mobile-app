import {createDrawerNavigator} from '@react-navigation/drawer';
import JobListScreen from '../screens/JobListScreen';
import {Text} from 'react-native';
import AddNotesScreen from '../screens/AddNotesScreen';

const Drawer = createDrawerNavigator();

const FeedScreen = () => {
  return <Text>Feed Screen</Text>;
};
const ArticleScreen = () => {
  return <Text>Article Screen</Text>;
};

function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="JobListScreen" component={JobListScreen} />
      <Drawer.Screen name="AddNotesScreen" component={AddNotesScreen} />
      <Drawer.Screen name="Article" component={ArticleScreen} />
    </Drawer.Navigator>
  );
}

export default DrawerNavigator;
