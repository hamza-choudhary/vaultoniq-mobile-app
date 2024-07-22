import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {ResultCount} from './components/ResultCount';
import {SearchBar} from './components/SearchBar';
import {SearchItem} from './components/SearchItem';

const CAR_DATA = [
  {
    id: 1,
    ro_number: 18398,
    model: 2023,
    name: 'BMW 5 Series Blue Variant M Converted',
    imageUrl:
      'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?cs=srgb&dl=pexels-mikebirdy-170811.jpg&fm=jpg',
    lot: 'C',
  },
  {
    id: 2,
    ro_number: 18521,
    model: 2023,
    name: 'Pagani Zonda EX Silva',
    imageUrl: 'https://cdn.motor1.com/images/mgl/g440ng/s3/rimac-nevera.jpg',
    lot: 'A',
  },
  {
    id: 3,
    ro_number: 18521,
    model: 2021,
    name: 'Mercedes AMG GT Modified Body Kit',
    imageUrl:
      'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?cs=srgb&dl=pexels-mikebirdy-3729464.jpg&fm=jpg',
    lot: 'B',
  },
  {
    id: 4,
    ro_number: 18521,
    model: 2022,
    name: 'Rolls Royce Ghost Luxury Special Edition',
    imageUrl:
      'https://www.autocar.co.uk/sites/autocar.co.uk/files/styles/gallery_slide/public/images/car-reviews/first-drives/legacy/rolls_royce_phantom_top_10.jpg?itok=XjL9f1tx',
    lot: 'A',
  },
  {
    id: 5,
    ro_number: 18398,
    model: 2023,
    name: 'BMW 5 Series Blue Variant M Converted',
    imageUrl:
      'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?cs=srgb&dl=pexels-mikebirdy-170811.jpg&fm=jpg',
    lot: 'C',
  },
  {
    id: 6,
    ro_number: 18521,
    model: 2023,
    name: 'Pagani Zonda EX Silva',
    imageUrl: 'https://cdn.motor1.com/images/mgl/g440ng/s3/rimac-nevera.jpg',
    lot: 'A',
  },
  {
    id: 7,
    ro_number: 18521,
    model: 2021,
    name: 'Mercedes AMG GT Modified Body Kit',
    imageUrl:
      'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?cs=srgb&dl=pexels-mikebirdy-3729464.jpg&fm=jpg',
    lot: 'B',
  },
  {
    id: 8,
    ro_number: 18521,
    model: 2022,
    name: 'Rolls Royce Ghost Luxury Special Edition',
    imageUrl:
      'https://www.autocar.co.uk/sites/autocar.co.uk/files/styles/gallery_slide/public/images/car-reviews/first-drives/legacy/rolls_royce_phantom_top_10.jpg?itok=XjL9f1tx',
    lot: 'A',
  },
];

export default function Search() {
  return (
    <SafeAreaView style={[styles.safeArea, styles.flex1]}>
      <SearchBar />
      <View style={[styles.container, styles.flex1]}>
        <ResultCount results={652} />
        <View style={styles.results}>
          <Text style={styles.h1}>Results</Text>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={CAR_DATA}
            keyExtractor={item => item.id}
            renderItem={({item}) => <SearchItem item={item} />}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex1: {flex: 1},
  safeArea: {backgroundColor: COLORS.BLACK},
  container: {
    backgroundColor: COLORS.BG_BASE,
    paddingHorizontal: 10,
    paddingTop: 20,
    paddingBottom: hp(15),
    gap: 20,
  },
  results: {gap: 10},
  h1: {color: COLORS.WHITE, fontFamily: FONTS.BOLD, fontSize: FONT_SIZE.LARGE},
});
