import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {StyleSheet, Text} from 'react-native';

export function AppDescription({description}) {
  return <Text style={styles.description}>{description}</Text>;
}

const styles = StyleSheet.create({
  description: {
    fontSize: FONT_SIZE.BASE,
    fontFamily: FONTS.BASE,
    color: COLORS.LIGHT_GREY,
  },
});
