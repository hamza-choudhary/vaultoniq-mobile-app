import {AuthProvider} from '@contexts';
import {NavigationContainer} from '@react-navigation/native';
import MainStack from './MainStack';

export default function Navigation() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <MainStack />
      </NavigationContainer>
    </AuthProvider>
  );
}
