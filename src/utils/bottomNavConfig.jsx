import {StyleSheet, Text} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import IonIcon from 'react-native-vector-icons/Ionicons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {ROUTES} from '../constants/routes';
import {COLORS} from './ui-constants';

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
      } else if (route.name === ROUTES.ANALYTICS) {
        iconName = focused ? 'bar-chart' : 'bar-chart-outline';
      } else if (route.name === ROUTES.PARTS) {
        return <MCIcon name="car-door-lock" size={hp(2.75)} color={color} />;
      }
      return <IonIcon name={iconName} size={hp(2.75)} color={color} />;
    },
    tabBarLabel: ({focused}) => {
      let label;
      if (route.name === ROUTES.DRAWER_NAVIGATOR) {
        label = 'Job list';
      } else if (route.name === ROUTES.ANALYTICS) {
        label = 'Analytics';
      } else if (route.name === ROUTES.PARTS) {
        label = 'Parts';
      }
      return (
        <Text
          style={{
            fontSize: hp(1.5),
            color: focused ? COLORS.PRIMARY : COLORS.DEFAULT_BORDER,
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
