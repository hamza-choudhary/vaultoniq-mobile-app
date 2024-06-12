import {ErrorMessage, LoadingSpinner, NoDataFound} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import PropTypes from 'prop-types';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {PartItem} from './components/PartItem';

export default function Parts({route}) {
  const {isError, isLoading, data} = useJobData();

  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.innerContainer}>
          <ErrorMessage message={MESSAGES.ERRORS.API} />
        </View>
      </SafeAreaView>
    );
  }

  if (isLoading) {
    <LoadingSpinner isLoading={true} />;
  }

  if (data?.parts?.length === 0) {
    return <NoDataFound />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.h1}>Parts</Text>
        <FlatList
          data={data?.parts}
          keyExtractor={item => item.id}
          renderItem={({item}) => <PartItem item={item} />}
          showsVerticalScrollIndicator={false}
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
