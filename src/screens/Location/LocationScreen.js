import {useState} from 'react';
import {SafeAreaView, StyleSheet, View} from 'react-native';

import {COLORS, MID_SPACING} from '../../utils/ui-constants';
import LocationSearchHeader from './LocationSearchHeader';
import LocationResultsContent from './LocationResultsContent';
import LocationSearchResults from './LocationSearchResults';
import AppTitle from '../../components/AppTitle';
import ItemSeparator from '../../components/ItemSeparator';

const LocationScreen = () => {
  const [value, setValue] = useState('');
  return (
    <SafeAreaView style={styles.container}>
      <LocationSearchHeader value={value} setValue={setValue} />
      <LocationResultsContent resultsCount={652} />
      <View style={styles.searchResultsContainer}>
        <AppTitle title={'Results'} />
        <ItemSeparator />
      </View>
      <LocationSearchResults />
    </SafeAreaView>
  );
};

export default LocationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
  },
  searchResultsContainer: {
    paddingHorizontal: MID_SPACING,
  },
});
