// export default function PartsScreen() {
//   // FIXME: the names of both parts components screen should change also their routes
//   return <JobDetailPartsScreen />;
// }

import {SafeAreaView, StyleSheet, View} from 'react-native';

import {COLORS} from '../utils/ui-constants';
import SelectDamagedArea from '../components/jobDetail/SelectDamagedArea';

export default function PartsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <SelectDamagedArea />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  h1: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 24,
  },
  container: {
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
    display: 'flex',
    flex: 1,
    paddingVertical: 10,
  },
  button: {
    paddingHorizontal: 70,
    marginTop: 5,
  },
});
