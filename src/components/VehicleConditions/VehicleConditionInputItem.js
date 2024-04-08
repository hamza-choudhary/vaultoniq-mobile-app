import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
} from '../../utils/ui-constants';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Ionicons from 'react-native-vector-icons/Ionicons';

const VehicleConditionInputItem = ({label, value, isDateItem, setOpen}) => {
  return (
    <View style={styles.licensePlateContentItem}>
      <Text style={styles.licensePlateContentItemLabel}>{label}</Text>
      {!isDateItem && (
        <TextInput value={value} style={styles.licensePlateContentItemInput} />
      )}
      {isDateItem && (
        <View style={styles.licensePlateContentItemDateContainer}>
          <Text style={styles.licensePlateContentItemDateText}>
            {value ? value : 'N/A'}
          </Text>
          <TouchableOpacity onPress={() => setOpen(true)}>
            <Ionicons name="calendar" size={hp('2.25%')} color={COLORS.WHITE} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default VehicleConditionInputItem;

const styles = StyleSheet.create({
  licensePlateContentItem: {
    gap: 7,
  },
  licensePlateContentItemLabel: {
    // fontSize: hp('1.75%'),
    color: COLORS.DEFAULT_BORDER,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  licensePlateContentItemInput: {
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: DEFAULT_BORDER_RADIUS,
    paddingVertical: hp('0.25%'),
    paddingHorizontal: hp('1.25%'),
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  licensePlateContentItemDateText: {
    // fontSize: hp('1.75%'),
    textAlign: 'center',
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  licensePlateContentItemDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: DEFAULT_BORDER_RADIUS,
    paddingVertical: hp('0.9%'),
    paddingHorizontal: hp('1.25%'),
  },
});
