import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS, FONT_SIZE, FONTS} from '../utils/ui-constants';
import PrimaryButton from './buttons/PrimaryButton';

export default function NavigationButtons({border, primaryBtnText = 'Next'}) {
  return (
    <View style={[styles.container, border && {borderTopWidth: 1}]}>
      <TouchableOpacity style={styles.backBtn}>
        <View style={styles.backBtnContainer}>
          <Icon
            name="arrow-back-ios-new"
            size={FONT_SIZE.BASE}
            color={COLORS.WHITE}
          />
          <Text style={styles.backBtnText}>Back</Text>
        </View>
      </TouchableOpacity>
      <PrimaryButton title={primaryBtnText} style={styles.nextBtn} />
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
