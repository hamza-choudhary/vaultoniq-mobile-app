import {useState} from 'react';
import {SafeAreaView, StyleSheet, View} from 'react-native';

import AppTitle from '../../components/AppTitle';
import ItemSeparator from '../../components/ItemSeparator';
import {COLORS, MID_SPACING} from '../../constants/ui';
import LocationResultsContent from './LocationResultsContent';
import LocationSearchHeader from './LocationSearchHeader';
import LocationSearchResults from './LocationSearchResults';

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
