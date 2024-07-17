import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text} from 'react-native';
import {Section} from './Section';

export function Time({time}) {
  return (
    <Section heading="time">
      <Text style={styles.time}>02:04:38 </Text>
    </Section>
  );
}

const styles = StyleSheet.create({
  time: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
  },
});

Time.propTypes = {
  time: PropTypes.object,
};
