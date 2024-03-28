import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import PrimaryButton from './buttons/PrimaryButton';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Color} from '../utils/colors';

export default function NavigationButtons({border}) {
  return (
    <View style={[styles.container, border && {borderTopWidth: 1}]}>
      <TouchableOpacity style={styles.backBtn}>
        <Icon name="chevron-left" size={18} color={Color.white} />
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
    borderTopColor: 'gray',
    // borderTopWidth: 1,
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
  backBtnText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 20,
  },
});
