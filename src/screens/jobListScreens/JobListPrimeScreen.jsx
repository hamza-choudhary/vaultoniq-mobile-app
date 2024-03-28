import PropTypes from 'prop-types';
import {useState} from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text} from 'react-native';
import JobListItem from '../../components/joblist/JobListItem';
import NavigationButtons from '../../components/NavigationButtons';
import {JOB_LIST_DUMMY_DATA} from '../../constants/joblistdata';
import {COLORS} from '../../utils/ui-constants';

// batchItems = [
//   {vehicleId: '123', partId: '345'},
//   {vehicleId: '456', partId: '333'},
// ];

export default function JobListPrimeScreen() {
  const [batchItems, setBatchItems] = useState();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.h1}>Vehicle</Text>
      <FlatList
        data={JOB_LIST_DUMMY_DATA}
        keyExtractor={item => item.id}
        renderItem={RenderItem}
      />
      {/* TODO: handle functionality for batching */}
      <NavigationButtons />
    </SafeAreaView>
  );
}

RenderItem.propTypes = {
  item: PropTypes.object,
  setBatchItems: PropTypes.func,
};

function RenderItem({item, setBatchItems}) {
  return <JobListItem item={item} setBatchItems={setBatchItems} />;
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
