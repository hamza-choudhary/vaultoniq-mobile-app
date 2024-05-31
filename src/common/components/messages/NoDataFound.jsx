import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';

export function NoDataFound({message}) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message ?? 'No data found.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: COLORS.BG_BASE,
  },
  text: {
    color: COLORS.LIGHT_GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    flexWrap: 'wrap',
  },
});

NoDataFound.propTypes = {
  message: PropTypes.string,
};
