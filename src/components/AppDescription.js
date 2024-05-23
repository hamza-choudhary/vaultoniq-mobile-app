import {StyleSheet, Text} from 'react-native';
import {COLORS, FONT_SIZE, FONTS} from '../constants/ui';

const AppDescription = ({description}) => {
  return <Text style={styles.description}>{description}</Text>;
};

export default AppDescription;

const styles = StyleSheet.create({
  description: {
    fontSize: FONT_SIZE.BASE,
    fontFamily: FONTS.BASE,
    color: COLORS.LIGHT_GREY,
  },
});
