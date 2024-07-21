import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {convertTimeFromMicroseconds, convertTimeToTwoDigit} from '@utils';
import PropTypes from 'prop-types';
import {StyleSheet, Text} from 'react-native';
import {Section} from './Section';

export function Time({time}) {
  const timeObj = convertTimeFromMicroseconds(time);

  const hours = convertTimeToTwoDigit(timeObj.hours);
  const minutes = convertTimeToTwoDigit(timeObj.minutes);
  const seconds = convertTimeToTwoDigit(timeObj.seconds);

  return (
    <Section heading="time">
      <Text style={styles.time}>
        {hours}:{minutes}:{seconds}
      </Text>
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
  time: PropTypes.number,
};
