import {COLORS, MID_SPACING} from '@constants';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

export function drawerHamburger(navigator) {
  return function Hamburger() {
    return (
      <TouchableOpacity style={styles.container} onPress={navigator}>
        <FontAwesome6 size={20} name="bars-staggered" color={COLORS.WHITE} />
      </TouchableOpacity>
    );
  };
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.BLACK,
    marginLeft: wp(5),
  },
});
