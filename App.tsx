import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TabNavigator from './src/navigation/TabNavigator';

import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
const Stack = createNativeStackNavigator();

const App = () => {

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>

        <Stack.Screen
          name="SplashScreen"
          component={SplashScreen}
          options={{animation: 'slide_from_bottom'}}></Stack.Screen>
          <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={{animation: 'slide_from_bottom'}}></Stack.Screen>
          <Stack.Screen
          name="SignUpScreen"
          component={SignUpScreen}
          options={{animation: 'slide_from_bottom'}}></Stack.Screen>
         <Stack.Screen
          name="Tab"
          component={TabNavigator}
          options={{animation: 'slide_from_bottom'}}></Stack.Screen>        
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;