import {COLORS} from '@constants';
import {
  ANALYTICS_DAYS,
  ANALYTICS_MANUFACTURERS,
  ANALYTICS_MONTHS,
} from '@constants/dummy-data';
import {FlatList, SafeAreaView, StyleSheet} from 'react-native';
import MechanicInfo from './components/MechanicInfo';
import OverallEfficiency from './components/OverallEfficiency';
import ProgressListSection from './components/ProgressListSection';

const data = [
  {type: 'MechanicInfo', key: '1'},
  {type: 'OverallEfficiency', key: '2'},
  {type: 'Manufacturer', key: '3'},
  {type: 'Month', key: '4'},
  {type: 'Day', key: '5'},
];

const renderItem = ({item}) => {
  switch (item.type) {
    case 'MechanicInfo':
      return <MechanicInfo />;
    case 'OverallEfficiency':
      return <OverallEfficiency title={'Interior'} />;
    case 'Manufacturer':
      return (
        <ProgressListSection
          title={'By Manufacturer'}
          data={ANALYTICS_MANUFACTURERS}
        />
      );
    case 'Month':
      return <ProgressListSection title={'By Month'} data={ANALYTICS_MONTHS} />;
    case 'Day':
      return (
        <ProgressListSection
          title={'By Day of the Week'}
          data={ANALYTICS_DAYS}
        />
      );
    default:
      return null;
  }
};

export default function Efficiency() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.key}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
  },
});
