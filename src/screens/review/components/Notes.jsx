import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text} from 'react-native';
import {Section} from './Section';

export function Notes({notes}) {
  return (
    <Section heading="notes">
      <Text style={[styles.notes, !notes && styles.textGrey]}>
        {notes || 'no notes found'}
      </Text>
    </Section>
  );
}

const styles = StyleSheet.create({
  notes: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    fontWeight: '500',
    color: COLORS.WHITE,
  },
  textGrey: {color: COLORS.GREY},
});

Notes.propTypes = {
  notes: PropTypes.string,
};
