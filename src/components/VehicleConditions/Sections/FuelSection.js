import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import VehicleConditionsWrappper from '../VehicleConditionsWrappper';
import {
  COLORS,
  FONT_SIZE,
  FONTS,
  MID_BORDER_RADIUS,
} from '../../../utils/ui-constants';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

const FuelSection = ({fuel, setFuel}) => {
  const maxFuel = 5;
  return (
    <VehicleConditionsWrappper headerTitle={'Fuel'}>
      <View style={styles.fuelContainer}>
        {Array.from({length: maxFuel}).map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setFuel(index + 1)}
            style={[
              styles.fuelItemContainer,
              index < fuel && {backgroundColor: COLORS.GREEN},
            ]}>
            {index === 0 && <Text style={styles.fuelItemText}>E</Text>}
            {index === maxFuel - 1 && (
              <Text style={styles.fuelItemText}>F</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </VehicleConditionsWrappper>
  );
};

export default FuelSection;

const styles = StyleSheet.create({
  //   fuel styles
  fuelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  fuelItemContainer: {
    flex: 1,
    backgroundColor: '#222',
    alignItems: 'center',
    justifyContent: 'center',
    height: hp('6.5%'),
    borderRadius: MID_BORDER_RADIUS,
  },
  fuelItemText: {
    // fontSize: hp('1.75%'),
    // fontWeight: '500',
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
  },
});
