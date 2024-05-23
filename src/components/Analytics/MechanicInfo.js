import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import IonIcon from 'react-native-vector-icons/Ionicons';
import Dropdown from '../../common/components/dropdown/Dropdown';
import {COLORS, FONT_SIZE, MID_SPACING} from '../../constants/ui';
import DateItem from './DateItem';

const MechanicInfo = () => {
  const [currentDate, setCurrentDate] = useState({
    start: new Date(),
    end: new Date(),
  });
  const [priorDate, setPriorDate] = useState({
    start: new Date(),
    end: new Date(),
  });
  const [formattedCurrentDate, setFormattedCurrentDate] = useState({
    start: '',
    end: '',
  });
  const [formattedPriorDate, setFormattedPriorDate] = useState({
    start: '',
    end: '',
  });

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
        <View style={styles.dropdownSpacing}></View>
      </View>

      <View style={styles.dateItems}>
        <DateItem
          periodName={'Current'}
          date={currentDate}
          setDate={setCurrentDate}
          formattedDate={formattedCurrentDate}
          setFormattedDate={setFormattedCurrentDate}
        />
        <DateItem
          periodName={'Prior'}
          date={priorDate}
          setDate={setPriorDate}
          formattedDate={formattedPriorDate}
          setFormattedDate={setFormattedPriorDate}
        />
      </View>
    </View>
  );
};

export default MechanicInfo;

const styles = StyleSheet.create({
  container: {
    height: hp(27),
    backgroundColor: COLORS.BG_MID,
    padding: MID_SPACING,
    justifyContent: 'space-between',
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
    fontSize: FONT_SIZE.XL,
    color: COLORS.WHITE,
    fontWeight: 'bold',
  },
  subText: {
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.LIGHT_GREY,
  },

  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    width: '100%',
  },
  locationLabel: {
    fontSize: FONT_SIZE.BASE,
    color: COLORS.LIGHT_GREY,
  },

  dropdownSpacing: {
    flex: 1.15,
  },

  dateItems: {
    gap: hp(1.25),
  },
});
