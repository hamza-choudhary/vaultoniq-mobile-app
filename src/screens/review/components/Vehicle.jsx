import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import {Section} from './Section';

export function Vehicle({vehicle}) {
  return (
    <Section heading="vehicle">
      <Text style={styles.carName}>
        2023 Nissan Path Finder dkfjdlk fdlkfj dl fjdl fjdlfj dlkjf dl fdkf j
      </Text>
      <View style={styles.textContainer}>
        <Text style={styles.text}>Silver</Text>
        <Text style={styles.text}>RO # SF-3282740</Text>
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  carName: {
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.WHITE,
  },
  textContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  text: {
    color: COLORS.GREY,
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    fontSize: FONT_SIZE.BASE_MD,
  },
});

Vehicle.propTypes = {
  vehicle: PropTypes.object,
};
