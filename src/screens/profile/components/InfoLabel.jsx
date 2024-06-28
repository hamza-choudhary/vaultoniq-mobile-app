import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';

export function InfoLabel({label, data}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.data}>{data}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GREY,
  },
  label: {
    color: COLORS.GREY,
    fontFamily: FONTS.FONT_400,
    fontSize: FONT_SIZE.MEDIUM,
  },
  data: {
    color: COLORS.LIGHT_GREY,
    fontFamily: FONTS.FONT_400,
    fontSize: FONT_SIZE.LARGE,
  },
});

InfoLabel.propTypes = {
  label: PropTypes.string,
  data: PropTypes.string,
};
