import {AuthProvider} from '@contexts';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import MainStack from './MainStack';

export default function Navigation() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AuthProvider>
          <MainStack />
        </AuthProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
