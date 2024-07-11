import {BOTTOM_TABS_LABELS, COLORS, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Foundation from 'react-native-vector-icons/Foundation';
import IonIcon from 'react-native-vector-icons/Ionicons';

export function BottomTabsList({state, descriptors, navigation}) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.tabBar,
        {
          paddingTop: hp(1),
          paddingLeft: insets.left,
          paddingRight: insets.right,
          paddingBottom: insets.bottom,
        },
      ]}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.btnContainer}>
            {renderIcon(label, isFocused)}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function renderIcon(label, isFocused) {
  let name;
  const size = hp(2.75);
  const color = isFocused ? COLORS.PRIMARY : COLORS.GREY;
  let Icon;

  if (label === BOTTOM_TABS_LABELS.HOME) {
    name = isFocused ? 'checkbox' : 'checkbox-outline';
    Icon = <IonIcon name={name} size={size} color={color} />;
  } else if (label === BOTTOM_TABS_LABELS.SEARCH) {
    name = isFocused ? 'search' : 'search-outline';
    Icon = <IonIcon name={name} size={size} color={color} />;
  } else if (label === BOTTOM_TABS_LABELS.LOCATION) {
    name = isFocused ? 'location' : 'location-outline';
    Icon = <IonIcon name={name} size={size} color={color} />;
  } else if (label === BOTTOM_TABS_LABELS.BATCH_JOBS) {
    Icon = <Foundation name="clipboard-notes" size={size} color={color} />;
  } else if (label === BOTTOM_TABS_LABELS.ANALYTICS) {
    Icon = <AntDesign name="areachart" size={size} color={color} />;
  } else {
    return null;
  }

  return (
    <View style={styles.btn}>
      {Icon}
      <Text style={[styles.label, isFocused ? styles.active : styles.inactive]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.BG_DARK,
    borderTopWidth: 0,
    elevation: 0,
  },
  btnContainer: {
    flex: 1,
  },
  btn: {
    alignItems: 'center',
  },
  label: {
    fontSize: hp(1.5),
    fontFamily: FONTS.BASE,
  },
  active: {
    color: COLORS.PRIMARY,
  },
  inactive: {
    color: COLORS.GREY,
  },
});

BottomTabsList.propTypes = {
  state: PropTypes.object,
  descriptors: PropTypes.object,
  navigation: PropTypes.object,
  position: PropTypes.object,
};
