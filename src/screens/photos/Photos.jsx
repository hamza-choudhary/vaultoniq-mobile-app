import {
  ErrorContainer,
  LoadingSpinner,
  RefreshController,
} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, PHOTOS_DAMAGED, PHOTOS_INTERIOR} from '@constants';
import {PhotosScreenContext} from '@contexts';
import {SafeAreaView, ScrollView, StyleSheet, View} from 'react-native';
import {ExteriorSection} from './components/ExteriorSection';
import {PhotosSection} from './components/PhotosSection';

export default function Photos() {
  return (
    <PhotosScreenContext>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Screen />
        </View>
      </SafeAreaView>
    </PhotosScreenContext>
  );
}

function Screen() {
  const {isError, isLoading, refetch, isRefetching} = useJobData();

  if (isError) {
    return <ErrorContainer />;
  }

  function onRefresh() {
    refetch();
  }

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }>
        <View style={styles.subContainer}>
          <ExteriorSection />
          <PhotosSection title={'Interior'} category={PHOTOS_INTERIOR} />
          <PhotosSection title={'Damaged'} category={PHOTOS_DAMAGED} />
        </View>
      </ScrollView>
      <LoadingSpinner isLoading={isLoading} />
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: COLORS.BG_BASE},
  container: {flex: 1, padding: 10},
  subContainer: {flex: 1, gap: 20},
});
