import {ROUTES} from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Instructions, Login, Overview, Splash} from '@screens';
import {useAuth} from 'common/hooks';
import {BottomNavigator} from './BottomNavigator';

const Stack = createNativeStackNavigator();

export default function MainStack() {
  const {isLoggedIn} = useAuth();

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {isLoggedIn ? (
        <>
          <Stack.Screen
            name={ROUTES.BOTTOM_NAVIGATOR}
            component={BottomNavigator}
          />
        </>
      ) : (
        <>
          <Stack.Screen name={ROUTES.SPLASH} component={Splash} />
          <Stack.Screen name={ROUTES.INSTRUCTION} component={Instructions} />
          <Stack.Screen name={ROUTES.LOGIN} component={Overview} />
        </>
      )}
    </Stack.Navigator>
  );
}
