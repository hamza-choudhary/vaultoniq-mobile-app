import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {COLORS, FONT_SIZE, FONTS} from '../utils/ui-constants';

const AppButton = ({btnText, onPress}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.appBtn}>
      <Text style={styles.appBtnText}>{btnText}</Text>
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  appBtn: {
    // flex: 1,
    width: '100%',
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 8,
    padding: '4%',
  },
  appBtnText: {
    color: COLORS.WHITE,
    fontWeight: '500',
    fontSize: FONT_SIZE.BASE,
    textAlign: 'center',
    fontFamily: FONTS.BASE,
  },
});
