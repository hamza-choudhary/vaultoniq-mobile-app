import {COLORS, FONT_SIZE, FONTS, MID_SPACING, XSM_SPACING} from '@constants';
import {Dropdown} from 'common/components';
import {StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export default function QCItem() {
  return (
    <View style={styles.qcItem}>
      <Text
        style={[styles.qcNumber, data?.selectedValue && styles.selectedItem]}>
        {index + 1}
      </Text>
      <Text style={[styles.qcText, data?.selectedValue && styles.selectedItem]}>
        {data?.value}
      </Text>
      <View style={styles.dropdownContainer}>
        <Dropdown
          data={DROPDOWN_DATA}
          placeholder="Select"
          changeHandler={handleOptionPress}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    paddingHorizontal: XSM_SPACING,
    paddingVertical: MID_SPACING,
  },
  qcItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: hp(1),
  },
  qcNumber: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  qcText: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    flex: 1,
  },
  selectedItem: {
    color: COLORS.GREY,
  },
  dropdownContainer: {
    flex: 0.5,
  },
});
