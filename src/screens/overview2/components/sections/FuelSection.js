import {COLORS, FONT_SIZE, FONTS, MID_BORDER_RADIUS} from '@constants';
import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {VehicleConditionsWrapper} from '../VehicleConditionsWrapper';

export function FuelSection({fuel, setFuel}) {
  const maxFuel = 5;
  return (
    <VehicleConditionsWrapper headerTitle={'Fuel'}>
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
    </VehicleConditionsWrapper>
  );
}

const styles = StyleSheet.create({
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
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
  },
});
