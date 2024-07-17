import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {StyleSheet, Text} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {Section} from './Section';

export function Notes() {
  return (
    <Section heading="notes" style={styles.container}>
      <Text style={styles.notes}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo dolor,
        dolorem tempora veniam voluptate reiciendis officia laboriosam alias
        nemo non natus quidem tempore enim, aliquid inventore corrupti incidunt,
        magni vitae ipsam atque. Magni suscipit sequi aspernatur eius provident
        illum aut modi, dolore quidem magnam cum dolorem consequuntur a alias
        enim!
      </Text>
    </Section>
  );
}

const styles = StyleSheet.create({
  container: {marginBottom: hp(5)},
  notes: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    fontWeight: '500',
    color: COLORS.WHITE,
  },
});
