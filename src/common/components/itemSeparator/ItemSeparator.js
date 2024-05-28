import {COLORS, XSM_SPACING} from '@constants';
import {StyleSheet, View} from 'react-native';

export function ItemSeparator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  separator: {
    height: 1,
    width: '100%',
    backgroundColor: COLORS.GREY,
    marginVertical: XSM_SPACING,
  },
});
