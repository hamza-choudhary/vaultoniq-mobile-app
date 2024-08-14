import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export function BackButton({...props}) {
  return (
    <TouchableOpacity {...props}>
      <View style={styles.backBtnContainer}>
        <Icon name="arrow-back-ios-new" size={15} color={COLORS.WHITE} />
        <Text style={styles.backBtnText}>Back</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  backBtnContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  backBtnText: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
  },
});
