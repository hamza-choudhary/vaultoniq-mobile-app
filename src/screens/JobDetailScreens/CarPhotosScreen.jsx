import React from 'react';
import {SafeAreaView, ScrollView, StyleSheet, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ExteriorSection from '../../components/jobDetail/CarPhotos/ExteriorSection';
import PhotosSection from '../../components/jobDetail/CarPhotos/PhotosSection';
import {PHOTOS_DAMAGED, PHOTOS_INTERIOR} from '../../constants/constants';
import {PhotosScreenContext} from '../../contexts';
import {COLORS} from '../../utils/ui-constants';

export default function CarPhotosScreen() {
  return (
    <PhotosScreenContext>
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.subContainer}>
            <ExteriorSection />
            <PhotosSection title={'Interior'} category={PHOTOS_INTERIOR} />
            <PhotosSection title={'Damaged'} category={PHOTOS_DAMAGED} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </PhotosScreenContext>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    padding: hp('2.25%'),
  },
  subContainer: {
    flex: 1,
    gap: 20,
  },
});
