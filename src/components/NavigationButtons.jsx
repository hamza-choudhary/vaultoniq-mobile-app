import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import PrimaryButton from './buttons/PrimaryButton';

export default function NavigationButtons() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn}>
        <Text style={styles.backBtnText}>Back</Text>
      </TouchableOpacity>
      <PrimaryButton title="Next" style={styles.nextBtn} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    gap: 8,
  },
  nextBtn: {
    flex: 2,
    // backgroundColor: 'green',
    width: '100%',
  },
  backBtn: {
    flex: 1,
    textAlign: 'center',
    // backgroundColor: 'yellow',
    paddingVertical: 16,
  },
  backBtnText: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 20,
  },
});
