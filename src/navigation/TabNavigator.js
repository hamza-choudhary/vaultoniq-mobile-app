import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import JobListScreen from '../screens/JobListScreen';
import {Color} from '../utils/colors';
import IonIcon from 'react-native-vector-icons/Ionicons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import OctIcon from 'react-native-vector-icons/Octicons';

import DrawerNavigator from './DrawerNavigator';

const AnalyticsScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Color.background,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{color: Color.white, fontSize: 24}}>Analytics Screen</Text>
    </View>
  );
};
const PartsScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Color.background,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{color: Color.white, fontSize: 24}}>Parts Screen</Text>
    </View>
  );
};

const CustomLabel = ({focused, text}) => {
  return (
    <Text style={{color: focused ? Color.primary : Color.borderGray}}>
      {text}
    </Text>
  );
};

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="JobListScreen"
      screenOptions={{
        tabBarHideOnKeyboard: true,
        headerShown: false,
        // tabBarShowLabel: false,
        tabBarStyle: styles.tabBarStyle,
        // tabBarBackground: () => (
        //   <BlurView
        //     overlayColor=""
        //     blurAmount={15}
        //     style={styles.BlurViewStyles}
        //   />
        // ),
      }}>
      {/* <Tab.Screen
        name="JobListScreen"
        component={JobListScreen}
        options={{
          tabBarIcon: ({focused, color, size}) => (
            <>
              {focused ? (
                <IonIcon name="home" size={25} color={Color.primary} />
              ) : (
                <IonIcon
                  name="home-outline"
                  size={25}
                  color={Color.borderGray}
                />
              )}
            </>
          ),
          tabBarLabel: ({focused}) => (
            <CustomLabel focused={focused} text={'Jobs list'} />
          ),
        }}
      /> */}
      <Tab.Screen
        name="DrawerNavigator"
        component={DrawerNavigator}
        options={{
          tabBarIcon: ({focused, color, size}) => (
            <>
              <OctIcon
                name="tasklist"
                size={25}
                color={focused ? Color.primary : Color.borderGray}
              />
            </>
          ),
          tabBarLabel: ({focused}) => (
            <CustomLabel focused={focused} text={'Jobs list'} />
          ),
        }}
      />

      <Tab.Screen
        name="AnalyticsScreen"
        component={AnalyticsScreen}
        options={{
          tabBarIcon: ({focused, color, size}) => (
            <>
              {focused ? (
                <IonIcon name="bar-chart" size={25} color={Color.primary} />
              ) : (
                <IonIcon
                  name="bar-chart-outline"
                  size={25}
                  color={Color.borderGray}
                />
              )}
            </>
          ),
          tabBarLabel: ({focused}) => (
            <CustomLabel focused={focused} text={'Analytics'} />
          ),
        }}
      />
      <Tab.Screen
        name="PartsScreen"
        component={PartsScreen}
        options={{
          tabBarIcon: ({focused, color, size}) => (
            <MCIcon
              name="car-door-lock"
              size={25}
              color={focused ? Color.primary : Color.borderGray}
            />
          ),
          tabBarLabel: ({focused}) => (
            <CustomLabel focused={focused} text={'Parts'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    height: 60,
    paddingBottom: 5,
    // position: 'absolute',
    backgroundColor: Color.backgroundDark,
    borderTopWidth: 0,
    elevation: 0,
    borderTopColor: 'transparent',
  },
  BlurViewStyles: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
});

export default TabNavigator;
