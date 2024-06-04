import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {PrimaryButton} from '../primary/PrimaryButton';

export function NavigationButtons({
  border,
  secondaryOnPress,
  primaryOnPress,
  primaryBtnText = 'Next',
}) {
  return (
    <View style={[styles.container, border && {borderTopWidth: 1}]}>
      <TouchableOpacity style={styles.backBtn} onPress={secondaryOnPress}>
        <View style={styles.backBtnContainer}>
          <Icon
            name="arrow-back-ios-new"
            size={FONT_SIZE.BASE}
            color={COLORS.WHITE}
          />
          <Text style={styles.backBtnText}>Back</Text>
        </View>
      </TouchableOpacity>
      <PrimaryButton
        onPress={primaryOnPress}
        title={primaryBtnText}
        style={styles.nextBtn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginTop: 10,
    gap: 8,
    borderTopColor: 'gray',
    borderTopWidth: 1,
    paddingTop: '1.5%',
    paddingHorizontal: '5%',
    backgroundColor: COLORS.BG_BASE,
  },
  nextBtn: {
    flex: 2,
    width: '100%',
  },
  backBtn: {
    flex: 0.75,
    flexDirection: 'row',
    alignItems: 'center',
    // paddingVertical: 16,
  },
  backBtnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  backBtnText: {
    // fontWeight: 'bold',
    color: '#fff',
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BOLD,
  },
});
