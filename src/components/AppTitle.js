import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {COLORS, FONT_SIZE, FONTS} from '../utils/ui-constants';

const AppTitle = ({title}) => {
  return <Text style={styles.titleText}>{title}</Text>;
};

export default AppTitle;

const styles = StyleSheet.create({
  titleText: {
    fontSize: FONT_SIZE.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.WHITE,
  },
});
