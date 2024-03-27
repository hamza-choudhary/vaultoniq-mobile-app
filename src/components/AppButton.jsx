import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React from 'react';
import {Color} from '../utils/colors';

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
    backgroundColor: Color.primary,
    borderRadius: 8,
    padding: '4%',
  },
  appBtnText: {
    color: Color.white,
    fontWeight: '500',
    fontSize: 16,
    textAlign: 'center',
  },
});
