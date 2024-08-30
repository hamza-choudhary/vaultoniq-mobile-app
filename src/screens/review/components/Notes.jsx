import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, TextInput} from 'react-native';
import {Section} from './Section';

export function Notes({value, setNotes}) {
  return (
    <Section heading="notes">
      <TextInput
        multiline
        style={styles.notes}
        placeholder="update notes"
        placeholderTextColor={COLORS.GREY}
        textAlignVertical="top"
        value={value}
        onChangeText={text => setNotes(text)}
        autoCapitalize="none"
        autoCorrect={false}
      />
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
  value: PropTypes.string,
  setNotes: PropTypes.func,
};
