import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import JobDetailPartItem from '../../components/jobDetail/JobDetailPartItem';
import {PARTS_DUMMY_DATA} from '../../constants/dummy-data';
import {COLORS, FONT_SIZE, FONTS} from '../../constants/ui';

export default function JobDetailPartsScreen(params) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.h1}>Parts</Text>
        <FlatList
          data={PARTS_DUMMY_DATA}
          keyExtractor={item => item.partNo}
          renderItem={({item}) => <JobDetailPartItem item={item} />}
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
    marginBottom: hp(1.8),
  },
});
