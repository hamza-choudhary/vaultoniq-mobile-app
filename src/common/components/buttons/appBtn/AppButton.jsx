import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {MID_SPACING} from '@constants/ui';
import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export function AppButton({
  btnText,
  onPress,
  isLoading = false,
  width,
  variant = 'primary',
  btnStyle,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isLoading}
      style={[
        styles.appBtn,
        {width: width ? width : 'auto'},
        variant === 'secondary' && {backgroundColor: COLORS.BTN_GREEN},
        btnStyle,
      ]}>
      <View style={styles.btnContainer}>
        <Text style={styles.appBtnText}>{btnText}</Text>
        {isLoading && <ActivityIndicator size="small" color={COLORS.WHITE} />}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  appBtn: {
    width: '100%',
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 8,
    paddingVertical: MID_SPACING,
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
