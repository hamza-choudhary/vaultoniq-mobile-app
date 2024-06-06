import {COLORS, FONT_SIZE, FONTS} from '@constants';
import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export function AppButton({btnText, onPress, isLoading = false, width}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isLoading}
      style={[styles.appBtn, {width: width ? width : ''}]}>
      <View style={styles.btnContainer}>
        <Text style={styles.appBtnText}>{btnText}</Text>
        {isLoading && <ActivityIndicator size="small" color={COLORS.WHITE} />}
      </View>
    </TouchableOpacity>
  );
}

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
  btnContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: wp(4),
  },
});
