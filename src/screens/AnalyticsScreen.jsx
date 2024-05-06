import {StyleSheet, Text, View} from 'react-native';

import {COLORS, FONT_SIZE, MID_SPACING} from '../utils/ui-constants';
import {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import GraphContainer from '../components/Analytics/GraphContainer';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MechanicInfo from '../components/Analytics/MechanicInfo';
import OverallEfficeincy from '../components/Analytics/OverallEfficeincy';

export default function AnalyticsScreen() {
  return (
    <View style={styles.container}>
      <MechanicInfo />
      <OverallEfficeincy />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
  },

  title: {
    fontSize: hp(3),
    color: COLORS.WHITE,
    fontWeight: 'bold',
  },

  statsContainer: {
    // backgroundColor: 'red',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30,
    marginVertical: hp(2),
  },

  statsText: {
    fontSize: hp(3.25),
    color: COLORS.LIGHT_GREY,
  },

  trendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  trendText: {
    color: COLORS.LIGHT_GREY,
    fontSize: FONT_SIZE.BASE,
  },

  allChartsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    justifyContent: 'space-between',
    gap: hp(2.5),
  },
});
