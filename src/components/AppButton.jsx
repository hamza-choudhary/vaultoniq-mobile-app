import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {COLORS, FONT_SIZE, FONTS} from '../utils/ui-constants';

const AppButton = ({btnText, onPress, isLoading = false}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.appBtn}>
      <View style={styles.btnContainer}>
        <Text style={styles.appBtnText}>{btnText}</Text>
        {isLoading && <ActivityIndicator size="small" color={COLORS.WHITE} />}
      </View>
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
  btnContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: wp(4),
  },
});
