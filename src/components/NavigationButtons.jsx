import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Color} from '../utils/colors';
import {COLORS} from '../utils/ui-constants';
import PrimaryButton from './buttons/PrimaryButton';

export default function NavigationButtons() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn}>
        <View style={styles.backBtnContainer}>
          <Icon name="arrow-back-ios-new" size={15} color={COLORS.WHITE} />
          <Text style={styles.backBtnText}>Back</Text>
        </View>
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
    marginTop: 10,
    gap: 8,
    borderTopColor: 'gray',
    borderTopWidth: 1,
    paddingTop: '3%',
    paddingBottom: '2%',
    paddingHorizontal: '5%',
  },
  nextBtn: {
    flex: 2,
    width: '100%',
  },
  backBtn: {
    flex: 0.75,
    flexDirection: 'row',
    textAlign: 'center',
    paddingVertical: 16,
  },
  backBtnContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
  backBtnText: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 20,
  },
});
