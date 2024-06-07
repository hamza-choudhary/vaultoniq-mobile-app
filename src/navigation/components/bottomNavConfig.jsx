import {COLORS, ROUTES} from '@constants';
import {StyleSheet, Text} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Foundation from 'react-native-vector-icons/Foundation';
import IonIcon from 'react-native-vector-icons/Ionicons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';

export function bottomNavConfig(route) {
  return {
    headerShown: false,
    tabBarStyle: styles.tabBar,
    tabBarInactiveTintColor: COLORS.GREY,
    tabBarActiveTintColor: COLORS.PRIMARY,
    tabBarIcon: ({color, focused}) => {
      let iconName;
      if (route.name === ROUTES.DRAWER_NAVIGATOR) {
        iconName = focused ? 'checkbox' : 'checkbox-outline';
      } else if (route.name === ROUTES.RO_SEARCH) {
        iconName = focused ? 'search' : 'search-outline';
      } else if (route.name === ROUTES.LOCATION) {
        iconName = focused ? 'location' : 'location-outline';
      } else if (route.name === ROUTES.BATCH_JOB_STACK) {
        return (
          <Foundation name="clipboard-notes" size={hp(2.75)} color={color} />
        );
      } else if (route.name === ROUTES.ANALYTICS_STACK) {
        return <AntDesign name="areachart" size={hp(2.75)} color={color} />;
      }
      return <IonIcon name={iconName} size={hp(2.75)} color={color} />;
    },
    tabBarLabel: ({focused}) => {
      let label;
      if (route.name === ROUTES.DRAWER_NAVIGATOR) {
        label = 'Job list';
      } else if (route.name === ROUTES.BATCH_JOB_STACK) {
        label = 'Batch jobs';
      } else if (route.name === ROUTES.RO_SEARCH) {
        label = 'Search ROs';
      } else if (route.name === ROUTES.LOCATION) {
        label = 'Location';
      } else if (route.name === ROUTES.ANALYTICS_STACK) {
        label = 'Analytics';
      }
      return (
        <Text
          style={{
            fontSize: hp(1.5),
            color: focused ? COLORS.PRIMARY : COLORS.GREY,
          }}>
          {label}
        </Text>
      );
    },
  };
}

const styles = StyleSheet.create({
  tabBar: {
    height: hp(7),
    paddingBottom: hp(0.75),
    paddingTop: hp(0.25),
    backgroundColor: COLORS.BG_DARK,
    borderTopWidth: 0,
    elevation: 0,
  },
});
