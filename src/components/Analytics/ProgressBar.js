import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {COLORS, FONT_SIZE} from '../../utils/ui-constants';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

const ProgressBar = ({value}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.percentage}>{value}%</Text>
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressBarProgress,
            {
              width: `${value / 5}%`,
              backgroundColor: value < 200 ? '#e1c850' : 'rgb(84,219,23)',
            },
          ]}
        />

        <View style={styles.progressSection} />
        <View style={styles.progressSection} />
        <View style={styles.progressSection} />
        <View style={styles.progressSection} />
        <View style={{flex: 1}} />
      </View>
    </View>
  );
};

export default ProgressBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  percentage: {
    color: COLORS.LIGHT_GREY,
    fontSize: FONT_SIZE.BASE,
  },

  progressBar: {
    flex: 1,
    height: hp(1.25),
    backgroundColor: COLORS.BG_DARK,
    borderRadius: hp(2),
    flexDirection: 'row',
    position: 'relative',
    overflow: 'hidden',
  },

  progressSection: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: COLORS.GREY,
    backgroundColor: 'transparent',
  },

  progressBarProgress: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: hp(1.25),
  },
});
