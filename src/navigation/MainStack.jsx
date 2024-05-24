import {ROUTES} from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Instructions, Login, Splash} from '@screens';
import {BottomNavigator} from './BottomNavigator';

const Stack = createNativeStackNavigator();

export default function MainStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.SPLASH}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name={ROUTES.SPLASH} component={Splash} />
      <Stack.Screen name={ROUTES.INSTRUCTION} component={Instructions} />
      <Stack.Screen name={ROUTES.LOGIN} component={Login} />
      <Stack.Screen
        name={ROUTES.BOTTOM_NAVIGATOR}
        component={BottomNavigator}
      />
    </Stack.Navigator>
  );
}
