import {AppTitle, ItemSeparator} from '@common/components';
import {COLORS, MID_SPACING} from '@constants';
import {useState} from 'react';
import {SafeAreaView, StatusBar, StyleSheet, Text, View} from 'react-native';
import LocationResultsContent from './components/LocationResultsContent';
import LocationSearchHeader from './components/LocationSearchHeader';
import LocationSearchResults from './components/LocationSearchResults';

export default function Location() {
  const [value, setValue] = useState('');
  return (
    <SafeAreaView style={styles.container}>
      {/* <View style={{flex: 1, backgroundColor: COLORS.BG_BASE}}>
        <Text>hello world</Text>
      </View> */}
      <LocationSearchHeader value={value} setValue={setValue} />
      <LocationResultsContent resultsCount={652} />
      <View style={styles.searchResultsContainer}>
        <AppTitle title={'Results'} />
        <ItemSeparator />
      </View>
      <LocationSearchResults />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BLACK,
  },
  searchResultsContainer: {
    paddingHorizontal: MID_SPACING,
  },
});
