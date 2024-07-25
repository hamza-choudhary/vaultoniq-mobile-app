import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {ResultCount} from './components/ResultCount';
import {SearchBar} from './components/SearchBar';

export function SearchWrapper({children, resultCount, onChangeText, value}) {
  return (
    <SafeAreaView style={[styles.safeArea, styles.flex1]}>
      <SearchBar value={value} onChangeText={onChangeText} />
      <View style={[styles.container, styles.flex1]}>
        <ResultCount results={resultCount} />
        <View style={styles.results}>
          <Text style={styles.h1}>Results</Text>
          {children}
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

SearchWrapper.propTypes = {
  children: PropTypes.node,
  resultCount: PropTypes.number,
  value: PropTypes.string,
  onChangeText: PropTypes.func,
};
