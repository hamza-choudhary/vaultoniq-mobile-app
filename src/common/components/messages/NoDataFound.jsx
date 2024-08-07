import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export function NoDataFound({message, containerStyle = {}}) {
  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.text}>{message ?? 'No data found.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: COLORS.BG_BASE,
    height: hp(60),
  },
  text: {
    color: COLORS.LIGHT_GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    flexWrap: 'wrap',
  },
});

NoDataFound.propTypes = {
  message: PropTypes.string,
  containerStyle: PropTypes.object,
};
