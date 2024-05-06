import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import IonIcon from 'react-native-vector-icons/Ionicons';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {COLORS, FONT_SIZE, MID_SPACING} from '../../utils/ui-constants';
import Dropdown from '../dropdown/Dropdown';

const MechanicInfo = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.nameContainer}>
          <IonIcon name="person" size={FONT_SIZE.LARGE} color={COLORS.WHITE} />
          <Text style={styles.nameText}>Fredrick</Text>
        </View>
        <Text style={styles.subText}>Mechanical</Text>
      </View>

      <View style={styles.locationItem}>
        <Text style={styles.locationLabel}>Location</Text>
        <Dropdown
          data={[
            {label: 'Smithfield', value: 'smithfield'},
            {label: 'Mexico', value: 'mexico'},
          ]}
        />
      </View>
    </View>
  );
};

export default MechanicInfo;

const styles = StyleSheet.create({
  container: {
    flex: 0.25,
    backgroundColor: COLORS.BG_MID,
    padding: MID_SPACING,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  nameText: {
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
    fontWeight: 'bold',
  },
  subText: {
    fontSize: FONT_SIZE.BASE,
    color: COLORS.LIGHT_GREY,
  },

  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationLabel: {
    fontSize: FONT_SIZE.BASE,
    color: COLORS.LIGHT_GREY,
  },
});
