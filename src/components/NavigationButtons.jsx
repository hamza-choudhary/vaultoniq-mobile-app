import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS} from '../utils/ui-constants';
import PrimaryButton from './buttons/PrimaryButton';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Color} from '../utils/colors';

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
  },
  backBtn: {
    flex: 0.75,
    flexDirection: 'row',
    textAlign: 'center',
    alignItems: 'center',
    gap: 12,
  },
  backBtnContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
  backBtnText: {
<<<<<<< HEAD
    textAlign: 'center',
=======
    fontWeight: 'bold',
>>>>>>> 9f59176 (style: add back icon reduce h1 size)
    color: '#fff',
    fontSize: 20,
  },
});
