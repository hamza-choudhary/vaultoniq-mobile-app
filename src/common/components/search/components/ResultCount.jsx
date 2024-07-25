import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import AntIcons from 'react-native-vector-icons/AntDesign';

export function ResultCount({results}) {
  return (
    <View style={styles.container}>
      <AntIcons name="exclamationcircleo" size={22} color={COLORS.YELLOW} />
      <View style={styles.textContainer}>
        <Text style={styles.h2}>{results} RESULTS</Text>
        <Text style={styles.text}>
          Try narrowing down your results. Search for information like RO number
          or owner name.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flexDirection: 'row', gap: 10},
  h2: {
    fontFamily: FONTS.BASE,
    fontWeight: '700',
    fontSize: FONT_SIZE.BASE_MD,
    color: COLORS.YELLOW,
  },
  text: {fontFamily: FONTS.BASE, color: COLORS.LIGHT_GREY, flexWrap: 'wrap'},
  textContainer: {gap: 5, flex: 1},
});

ResultCount.propTypes = {
  results: PropTypes.number,
};
