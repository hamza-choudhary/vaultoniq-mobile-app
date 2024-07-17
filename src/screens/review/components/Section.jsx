import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';

export function Section({heading, style, children}) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.h1}>{heading}</Text>
      <View style={styles.card}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {gap: 5, marginVertical: 10},
  h1: {
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
    textTransform: 'capitalize',
  },
  card: {
    gap: 20,
    backgroundColor: COLORS.BLACK,
    flex: 1,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.GREY,
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
});

Section.propTypes = {
  heading: PropTypes.string,
  children: PropTypes.node,
  style: PropTypes.object,
};
