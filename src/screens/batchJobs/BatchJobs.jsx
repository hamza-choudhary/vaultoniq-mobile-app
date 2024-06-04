import {NoDataFound, PrimaryButton} from '@common/components';
import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {FlatList, SafeAreaView, StyleSheet, View} from 'react-native';
import {BatchingItem} from './components/BatchingItem';

export default function BatchJobs({route}) {
  const [batchItems, setBatchItems] = useState([]);
  const {jobs} = route.params;

  if (jobs.length === 0) {
    return <NoDataFound message={MESSAGES.NO_JOBS_FOUND} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={jobs}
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

BatchJobs.propTypes = {
  route: PropTypes.object,
};
