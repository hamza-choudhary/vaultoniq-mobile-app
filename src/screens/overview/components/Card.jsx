import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';

export function Card({heading, children}) {
  return (
    <View style={styles.container}>
      {heading && (
        <View style={styles.header}>
          <Text style={styles.heading}>{heading}</Text>
        </View>
      )}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.BLACK,
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderWidth: 1,
    borderColor: COLORS.GREY,
  },
  heading: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontWeight: '700',
    fontSize: FONT_SIZE.MEDIUM,
    textTransform: 'uppercase',
  },
  header: {borderBottomColor: COLORS.GREY, borderBottomWidth: 1, padding: 20},
  content: {padding: 20},
});

Card.propTypes = {
  heading: PropTypes.string,
  children: PropTypes.node,
};
