import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ROUTES} from '../constants/routes';
import InstructionsScreen from '../screens/instructions/Instructions';
import LoginScreen from '../screens/login/Login';
import SplashScreen from '../screens/splash/Splash';
import BottomNavigator from './BottomNavigator';

const Stack = createNativeStackNavigator();

export default function MainStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.SPLASH}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name={ROUTES.SPLASH} component={SplashScreen} />
      <Stack.Screen name={ROUTES.INSTRUCTION} component={InstructionsScreen} />
      <Stack.Screen name={ROUTES.LOGIN} component={LoginScreen} />
      <Stack.Screen
        name={ROUTES.BOTTOM_NAVIGATOR}
        component={BottomNavigator}
      />
    </Stack.Navigator>
  );
}
