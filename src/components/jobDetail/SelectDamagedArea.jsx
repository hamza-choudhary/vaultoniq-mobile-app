import {StyleSheet, Text, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Dropdown from '../../common/components/dropdown/Dropdown';
import {DROPDOWN_DUMMY_DATA} from '../../constants/dummy-data';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
} from '../../constants/ui';
import CarChart from '../charts/carChart/CarChart';

export default function SelectDamagedArea() {
  return (
    <View style={styles.card}>
      <Text style={styles.h1}>Select damaged areas</Text>
      <View style={styles.chartContainer}>
        <CarChart activeIndexes={[7, 6]} />
      </View>
      <View style={styles.dropdownContainer}>
        <Text style={styles.label}>Primary</Text>
        <View style={styles.dropdown}>
          <Dropdown data={DROPDOWN_DUMMY_DATA} placeholder="Select Primary" />
        </View>
      </View>
      <View style={styles.dropdownContainer}>
        <Text style={styles.label}>Secondary</Text>
        <View style={styles.dropdown}>
          <Dropdown data={DROPDOWN_DUMMY_DATA} placeholder="Select Secondary" />
        </View>
      </View>
      <View style={styles.dropdownContainer}>
        <Text style={styles.label}>Additional</Text>
        <View style={styles.dropdown}>
          <Dropdown data={DROPDOWN_DUMMY_DATA} placeholder="Select Area" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    backgroundColor: COLORS.BG_DARK,
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: COLORS.DEFAULT_BORDER,
    borderWidth: 1,
    paddingVertical: hp('2.25%'),
    marginBottom: hp('2.25%'),
  },
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
    textAlign: 'center',
  },
  chartContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 25,
  },
  dropdownContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 0,
    paddingHorizontal: 15,
    marginVertical: 5,
  },
  dropdown: {
    flex: 1,
  },
  label: {
    width: wp(25),
    color: COLORS.GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
});
