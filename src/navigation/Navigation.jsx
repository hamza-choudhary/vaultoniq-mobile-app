import {NavigationContainer} from '@react-navigation/native';
import MainStack from './MainStack';

export default function Navigation(params) {
  return (
    <NavigationContainer>
      <MainStack />
    </NavigationContainer>
  );
}
