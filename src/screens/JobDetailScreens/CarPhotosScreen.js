import React from 'react';
import {FlatList, SafeAreaView, StyleSheet} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

import {COLORS} from '../../utils/ui-constants';
import ExteriorSection from '../../components/jobDetail/CarPhotos/ExteriorSection';
import PhotosSection from '../../components/jobDetail/CarPhotos/PhotosSection';

const data = [
  {type: 'ExteriorSection', key: '1'},
  {type: 'InteriorSection', key: '2'},
  {type: 'DamagedSection', key: '3'},
];

const renderItem = ({item}) => {
  // Check the type of component to render based on the item's type
  switch (item.type) {
    case 'ExteriorSection':
      return <ExteriorSection />;
    case 'InteriorSection':
      return <PhotosSection title={'Interior'} />;
    case 'DamagedSection':
      return <PhotosSection title={'Damaged'} />;
    default:
      return null;
  }
};

const CarPhotosScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.key}
      />
    </SafeAreaView>
  );
};

export default CarPhotosScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    padding: hp('2.25%'),
    gap: 20,
  },
});
