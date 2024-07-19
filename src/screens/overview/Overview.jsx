import {COLORS} from '@constants';
import {SafeAreaView, ScrollView, StyleSheet, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {
  Condition,
  DamagedAreas,
  DriveStatus,
  Exterior,
  Fuel,
  Information,
  Interior,
  LicensePlate,
  Odometer,
  SaveData,
} from './components';

export default function Overview() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.container}>
          <Information />
          <DamagedAreas />
          <DriveStatus />
          <Condition />
          <LicensePlate />
          <Exterior />
          <Interior />
          <Odometer />
          <Fuel />
          <SaveData />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: COLORS.BG_BASE},
  scrollView: {padding: 10, flex: 1},
  container: {gap: 18, paddingBottom: hp(6)},
});
