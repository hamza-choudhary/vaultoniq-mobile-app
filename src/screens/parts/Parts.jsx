import {
  ErrorContainer,
  LoadingSpinner,
  NoDataFound,
  RefreshController,
} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {PartItem} from './components/PartItem';

export default function Parts({route}) {
  const {isError, isLoading, data, refetch, isRefetching} = useJobData();

  if (isError) {
    return <ErrorContainer />;
  }

  if (isLoading) {
    <LoadingSpinner isLoading={true} />;
  }

  const partsData = data?.parts || [];

  function onRefresh() {
    refetch();
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.h1}>Parts</Text>
        <FlatList
          data={partsData}
          keyExtractor={item => item.id}
          renderItem={({item}) => <PartItem item={item} />}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshController
              refreshing={isRefetching}
              onRefresh={onRefresh}
            />
          }
          ListEmptyComponent={<NoDataFound />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
  },
  innerContainer: {
    paddingHorizontal: hp(2),
  },
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
    marginTop: hp(2),
    marginBottom: hp(1),
  },
});

Parts.propTypes = {
  route: PropTypes.object,
};
