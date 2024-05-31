import {PrimaryButton} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {BATCH_JOB_LIST_DUMMY_DATA} from '@constants/dummy-data';
import {useState} from 'react';
import {FlatList, SafeAreaView, StyleSheet, View} from 'react-native';
import {BatchingItem} from './components/BatchingItem';

// batchItems = [
//   {vehicleId: '123', partId: '345'},
//   {vehicleId: '456', partId: '333'},
// ];

export default function BatchJobs() {
  const [batchItems, setBatchItems] = useState([]);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={BATCH_JOB_LIST_DUMMY_DATA}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <BatchingItem item={item} setBatchItems={setBatchItems} />
        )}
        showsVerticalScrollIndicator={false}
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
