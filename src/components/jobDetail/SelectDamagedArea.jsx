import {StyleSheet, Text, View} from 'react-native';
import {COLORS, DEFAULT_BORDER_RADIUS} from '../../utils/ui-constants';
import CarChart from '../charts/carChart/CarChart';

export default function SelectDamagedArea() {
  return (
    <View style={styles.card}>
      <Text style={styles.h1}>Select damaged areas</Text>
      <View style={styles.chartContainer}>
        <CarChart activeIndexes={[7, 6]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    backgroundColor: COLORS.BG_DARK,
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: COLORS.DEFAULT_BORDER,
    borderWidth: 1,
    paddingVertical: 20,
  },
  h1: {
    fontSize: 24,
    color: COLORS.WHITE,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  chartContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
});
