import {COLORS} from '@constants';
import {StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Octicons';
export function ExportPhotos() {

  

  return (
    <TouchableOpacity style={styles.button}>
      <Icon name="download" size={24} color={COLORS.WHITE} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {padding: 5},
});
