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
<<<<<<< HEAD
=======
    width: '100%',
>>>>>>> c42078c (fix: styles in navigationButtom)
  },
  backBtn: {
    flex: 0.75,
    flexDirection: 'row',
    textAlign: 'center',
<<<<<<< HEAD
    alignItems: 'center',
    gap: 12,
=======
    paddingVertical: 16,
>>>>>>> c42078c (fix: styles in navigationButtom)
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
