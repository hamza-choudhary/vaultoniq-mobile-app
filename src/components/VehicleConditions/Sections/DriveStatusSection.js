import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import VehicleConditionsWrappper from '../VehicleConditionsWrappper';
import {
  COLORS,
  FONT_SIZE,
  FONTS,
  MID_BORDER_RADIUS,
  MID_SPACING,
} from '../../../utils/ui-constants';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

const DriveStatusSection = ({driveStatus, setDriveStatus}) => {
  return (
    <VehicleConditionsWrappper headerTitle={'Drive Status'}>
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
    </VehicleConditionsWrappper>
  );
};

export default DriveStatusSection;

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
