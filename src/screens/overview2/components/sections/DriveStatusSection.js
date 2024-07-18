import {
  COLORS,
  FONT_SIZE,
  FONTS,
  MID_BORDER_RADIUS,
  MID_SPACING,
} from '@constants';
import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {VehicleConditionsWrapper} from '../VehicleConditionsWrapper';

export function DriveStatusSection({driveStatus, setDriveStatus}) {
  return (
    <VehicleConditionsWrapper headerTitle={'Drive Status'}>
      <View style={styles.driveStatusContainer}>
        <TouchableOpacity
          style={[
            styles.driveStatusBtn,
            driveStatus === 'drivable' && {backgroundColor: COLORS.GREEN},
          ]}
          onPress={() => setDriveStatus('drivable')}>
          <Text style={styles.btnText}>Drivable</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.driveStatusBtn,
            driveStatus === 'not drivable' && {backgroundColor: COLORS.GREEN},
          ]}
          onPress={() => setDriveStatus('not drivable')}>
          <Text style={styles.btnText}>Not Drivable</Text>
        </TouchableOpacity>
      </View>
    </VehicleConditionsWrapper>
  );
}

const styles = StyleSheet.create({
  driveStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  driveStatusBtn: {
    flex: 1,
    backgroundColor: '#222',
    padding: MID_SPACING,
    borderRadius: MID_BORDER_RADIUS,
  },
  btnText: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
});
