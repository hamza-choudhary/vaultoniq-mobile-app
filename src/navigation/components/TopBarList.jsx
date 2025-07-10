import {COLORS, FONT_SIZE, FONTS, ROUTES} from '@constants';
import {isIOS} from '@utils';
import PropTypes from 'prop-types';
import React, {useEffect, useRef} from 'react';
import {
  Animated,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

export function TopBarList({
  state,
  descriptors,
  navigation,
  position,
  showBar = true,
  style,
}) {
  const flatListRef = useRef(null);
  const insets = useSafeAreaInsets();

  position.addListener(() => {});

  const isJobList = state.routeNames.some(
    route =>
      route === ROUTES.OVERVIEW ||
      route === ROUTES.ATTENDANCE ||
      route === ROUTES.ASSISTED_JOBS,
  );

  const topOffset = isIOS() ? 0 : 10;
  const defaultPadding = {
    paddingTop: isJobList ? 'auto' : insets.top + topOffset,
    paddingLeft: insets.left,
    paddingRight: insets.right,
  };

  const containerStyle = style
    ? [styles.mainContainer, defaultPadding, style]
    : [styles.mainContainer, defaultPadding];

  useEffect(() => {
    if (state.index !== 0) {
      scrollToIndex(state.index);
    }
  }, [state.index]);

  const scrollToIndex = index => {
    flatListRef.current.scrollToIndex({
      animated: true,
      index: index,
      viewPosition: 0.5,
    });
  };

  return (
    <View style={[containerStyle, !showBar && styles.displayNone]}>
      <FlatList
        ref={flatListRef}
        showsHorizontalScrollIndicator={false}
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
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

          const inputRange = state.routes.map((_, i) => i);
          const opacity = position.interpolate({
            inputRange,
            outputRange: inputRange.map(i => (i === index ? 1 : 0.5)),
          });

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
              <Animated.Text style={[styles.text, {opacity}]}>
                {label}
              </Animated.Text>
            </TouchableOpacity>
          );
        }}
        getItemLayout={(data, index) => ({
          length: wp(24),
          offset: wp(24) * index,
          index,
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.BLACK,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {marginHorizontal: wp(4), paddingTop: 10, paddingBottom: 6},
  contentContainer: {justifyContent: 'center'},
  button: {
    marginHorizontal: wp(0.4),
    paddingBottom: 4,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 4,
    borderBlockEndColor: COLORS.TAB_DISABLE_COLOR,
    width: wp(24),
  },
  active: {borderBlockEndColor: COLORS.BLUE},
  text: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    fontWeight: '500',
  },
  activeTxt: {color: COLORS.WHITE},
  displayNone: {display: 'none'},
});

TopBarList.propTypes = {
  state: PropTypes.object,
  descriptors: PropTypes.object,
  navigation: PropTypes.object,
  position: PropTypes.object,
  showBar: PropTypes.bool,
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
};
