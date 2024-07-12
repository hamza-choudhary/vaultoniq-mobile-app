import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';

export function ErrorMessage({message, styleContainer}) {
  if (!message) {
    return null;
  }

  return (
    <View style={styleContainer}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  text: {
    color: COLORS.RED,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    flexWrap: 'wrap',
  },
});

ErrorMessage.propTypes = {
  message: PropTypes.string,
  isError: PropTypes.bool,
  styleContainer: PropTypes.object,
};
