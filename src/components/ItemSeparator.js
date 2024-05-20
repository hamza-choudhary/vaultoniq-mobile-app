import {StyleSheet, View} from 'react-native';
import {COLORS, XSM_SPACING} from '../utils/ui-constants';

const ItemSeparator = () => {
  return <View style={styles.separator} />;
};

export default ItemSeparator;

const styles = StyleSheet.create({
  separator: {
    height: 1,
    width: '100%',
    backgroundColor: COLORS.GREY,
    marginVertical: XSM_SPACING,
  },
});
