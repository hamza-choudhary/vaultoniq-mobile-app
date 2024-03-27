import {FlatList, SafeAreaView, StyleSheet, Text} from 'react-native';
import JobListItem from '../components/joblist/JobListItem';
import NavigationButtons from '../components/NavigationButtons';
import VehicleOverview from '../components/overview/VehicleOverview';
import {JOB_LIST_DUMMY_DATA} from '../constants/joblistdata';
import {COLORS} from '../utils/ui-constants';

export default function OverviewScreen() {
  const DUMMY_DATA = {
    id: 'ro 18398',
    name: '2016 Jeep Grand Cherokee Limited RWD 4d utv',
    imgURI:
      'https://images.unsplash.com/photo-1441148345475-03a2e82f9719?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    vin: 'ic4re2343284',
  };

  return (
    <SafeAreaView style={styles.container}>
      <VehicleOverview
        id={DUMMY_DATA.id}
        name={DUMMY_DATA.name}
        imgURI={DUMMY_DATA.imgURI}
        vin={DUMMY_DATA.vin}
      />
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
    backgroundColor: COLORS.BODY_BACKGROUND,
    display: 'flex',
    height: '100%',
    paddingVertical: 10,
  },
});
