import PropTypes from 'prop-types';
import {
  Animated,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {COLORS, FONT_SIZE, FONTS} from '../../utils/ui-constants';

JobDetailTopBar.propTypes = {
  state: PropTypes.object,
  descriptors: PropTypes.object,
  navigation: PropTypes.object,
  position: PropTypes.object,
};

export default function JobDetailTopBar({
  state,
  descriptors,
  navigation,
  position,
}) {
  return (
    <View style={styles.mainContainer}>
      <FlatList
        showsHorizontalScrollIndicator={false}
        style={styles.container}
        horizontal={true}
        data={state.routes}
        keyExtractor={item => item.key}
        renderItem={({item: route, index}) => {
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
              key={label}
              accessibilityRole="button"
              accessibilityState={isFocused ? {selected: true} : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={[styles.button, isFocused && styles.active]}>
              <Animated.Text
                style={[styles.text, isFocused && styles.activeTxt]}>
                {label}
              </Animated.Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    paddingVertical: hp(1),
    backgroundColor: COLORS.BG_BASE,
  },
  container: {
    height: hp(5),
    backgroundColor: COLORS.BG_BASE,
    marginHorizontal: wp(4),
  },
  button: {
    marginHorizontal: wp(0.4),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(2.2),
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
