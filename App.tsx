// import {NavigationContainer} from '@react-navigation/native';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
// import React, {useEffect} from 'react';
// import TabNavigator from './src/navigation/TabNavigator';
// import TopTabs from './src/navigation/TopTabs';
// import JobListScreen from './src/screens/JobListScreen';
// import LoginScreen from './src/screens/LoginScreen';
// import OverviewScreen from './src/screens/OverviewScreen';
// import SignUpScreen from './src/screens/SignUpScreen';
// import SplashScreen from './src/screens/SplashScreen';
// import InstructionsScreen from './src/screens/InstructionsScreen';
import TimerScreen from './src/screens/TimerScreen';
// import CarPhotosScreen from './src/screens/CarPhotosScreen';
// 
const Stack = createNativeStackNavigator();
import 'react-native-gesture-handler';

import JobListNavigation from './src/navigation/jobListNavigations/JobListNavigation';

const App = () => {
  return (
    <JobListNavigation />
    // <NavigationContainer>
    //   <Stack.Navigator
    //     initialRouteName="SplashScreen"
    //     screenOptions={{headerShown: false}}>
    //     {/* <Stack.Screen
    //       name="JobListScreen"
    //       component={JobListScreen}
    //       options={{animation: 'slide_from_bottom'}}
        /> */}
        <Stack.Screen
          name="TabNavigator"
          component={TabNavigator}
          options={{animation: 'slide_from_bottom'}}
        />
    //     <Stack.Screen
    //       name="SplashScreen"
    //       component={SplashScreen}
    //       options={{animation: 'slide_from_bottom'}}></Stack.Screen>
    //     <Stack.Screen
    //       name="TopTabs"
    //       component={TopTabs}
    //       options={{animation: 'slide_from_bottom'}}
    //     />
    //     <Stack.Screen
    //       name="LoginScreen"
    //       component={LoginScreen}
    //       options={{animation: 'slide_from_bottom'}}></Stack.Screen>
        <Stack.Screen
          name="InstructionsScreen"
          component={InstructionsScreen}
          options={{animation: 'slide_from_bottom'}}></Stack.Screen>
    //     <Stack.Screen
    //       name="TimerScreen"
    //       component={TimerScreen}
    //       options={{animation: 'slide_from_bottom'}}></Stack.Screen>
    //     <Stack.Screen
    //       name="CarPhotosScreen"
    //       component={CarPhotosScreen}
    //       options={{animation: 'slide_from_bottom'}}></Stack.Screen>
    //     <Stack.Screen
    //       name="SignUpScreen"
    //       component={SignUpScreen}
    //       options={{animation: 'slide_from_bottom'}}></Stack.Screen>
    //     <Stack.Screen
    //       name="Tab"
    //       component={TabNavigator}
    //       options={{animation: 'slide_from_bottom'}}></Stack.Screen>
    //   </Stack.Navigator>
    // </NavigationContainer>
  );
};

export default App;
