import PropTypes from 'prop-types';
import {Animated, StyleSheet, TouchableOpacity, View} from 'react-native';
import {COLORS, FONT_SIZE, FONTS} from '../../utils/ui-constants';

JobListTopBar.propTypes = {
  state: PropTypes.object,
  descriptors: PropTypes.object,
  navigation: PropTypes.object,
  position: PropTypes.object,
};

export default function JobListTopBar({
  state,
  descriptors,
  navigation,
  position,
}) {
  return (
    <View style={styles.container}>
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

        // const inputRange = state.routes.map((_, i) => i);
        // const opacity = position.interpolate({
        //   inputRange,
        //   outputRange: inputRange.map(i => (i === index ? 1 : 0)),
        // });

        return (
          <TouchableOpacity
            key={label}
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={[styles.button, isFocused && styles.active]}>
            <Animated.Text style={[styles.text, isFocused && styles.activeTxt]}>
              {label}
            </Animated.Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.BG_DARK,
    paddingBottom: 6,
    borderBottomColor: COLORS.GREY,
    borderBottomWidth: 1,
    flexDirection: 'row',
    display: 'flex',
    gap: 4,
    justifyContent: 'center',
    alignItems: 'center',
    //FIXME: not working as required
    shadowColor: COLORS.RED,
    elevation: 20,
    shadowOpacity: 1,
    shadowOffset: {width: 1, height: 1},
    shadowRadius: 3,
    zIndex: 5,
  },
  button: {
    width: 60,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 1,
    borderBottomWidth: 4,
    borderBlockEndColor: COLORS.TAB_DISABLE_COLOR,
  },
  active: {
    borderBlockEndColor: COLORS.TAB_ACTIVE_COLOR,
  },
  text: {
    color: COLORS.GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  activeTxt: {
    color: COLORS.WHITE,
  },
});
