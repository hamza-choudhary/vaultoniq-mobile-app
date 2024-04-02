import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  MID_SPACING,
} from '../../utils/ui-constants';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

const VehicleConditionsWrappper = ({children, headerTitle}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{headerTitle}</Text>
      </View>
      <View style={styles.content}>{children}</View>
    </View>
  );
};

export default VehicleConditionsWrappper;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.BG_DARK,
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    marginBottom: hp('2.25%'),
  },
  header: {
    padding: MID_SPACING,
    borderBottomColor: COLORS.DEFAULT_BORDER,
    borderBottomWidth: 1,
  },
  headerText: {
    fontSize: hp('1.75%'),
    textTransform: 'uppercase',
    fontWeight: '500',
    color: COLORS.WHITE,
  },
  content: {
    padding: MID_SPACING,
  },
});
