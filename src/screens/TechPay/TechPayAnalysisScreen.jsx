import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {COLORS, FONT_SIZE, FONTS} from '../../utils/ui-constants';

export default function TechPayAnalysisScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.flexItem, {backgroundColor: 'red'}]}>
        <Text>dkjf</Text>
      </View>
      <View style={[styles.flexItem, {backgroundColor: 'yellow'}]}>
        <Text>df</Text>
      </View>
      <View style={[styles.flexItem, {backgroundColor: 'red'}]}>
        <Text>df</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexItem: {
    flex: 1,
    height: '100%',
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: hp(2),
  },
  h1: {
    fontSize: FONT_SIZE.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.WHITE,
  },
  btn: {
    width: '30%',
    paddingVertical: hp(2),
  },
});
