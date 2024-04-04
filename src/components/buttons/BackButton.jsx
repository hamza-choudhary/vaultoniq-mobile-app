import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS} from '../../utils/ui-constants';

export default function BackButton(...props) {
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
    gap: 5,
  },
  backBtnText: {
    fontWeight: 'bold',
    color: COLORS.WHITE,
    fontSize: 20,
  },
});
