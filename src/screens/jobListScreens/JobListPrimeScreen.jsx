import PropTypes from 'prop-types';
import {useState} from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import JobListItem from '../../components/jobList/JobListItem';
import NavigationButtons from '../../components/NavigationButtons';
import {JOB_LIST_DUMMY_DATA} from '../../constants/dummy-data';
import {COLORS, FONT_SIZE, FONTS} from '../../utils/ui-constants';

// batchItems = [
//   {vehicleId: '123', partId: '345'},
//   {vehicleId: '456', partId: '333'},
// ];

export default function JobListPrimeScreen() {
  const [batchItems, setBatchItems] = useState([]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.h1}>Vehicle</Text>
      <FlatList
        data={JOB_LIST_DUMMY_DATA}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <JobListItem item={item} setBatchItems={setBatchItems} />
        )}
      />
      {/* TODO: handle functionality for batching */}
      <View style={styles.button}>
        <PrimaryButton title="BATCH" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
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
