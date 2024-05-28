import {COLORS, FONT_SIZE, FONTS} from '@constants';
import React from 'react';
import {StyleSheet, Text} from 'react-native';

export function AppTitle({title}) {
  return <Text style={styles.titleText}>{title}</Text>;
}

const styles = StyleSheet.create({
  titleText: {
    fontSize: FONT_SIZE.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.WHITE,
  },
});
