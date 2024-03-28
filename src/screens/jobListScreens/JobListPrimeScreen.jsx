import {FlatList, SafeAreaView, StyleSheet, Text} from 'react-native';
import JobListItem from '../../components/joblist/JobListItem';
import NavigationButtons from '../../components/NavigationButtons';
import {JOB_LIST_DUMMY_DATA} from '../../constants/joblistdata';
import {COLORS} from '../../utils/ui-constants';

export default function JobListPrimeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.h1}>Vehicle</Text>
      <FlatList
        data={JOB_LIST_DUMMY_DATA}
        keyExtractor={item => item.id}
        renderItem={JobListItem}
      />
      <NavigationButtons />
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
    flex: 1,
    paddingVertical: 10,
  },
});
