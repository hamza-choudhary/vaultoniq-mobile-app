import {DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export function PrimaryButton(props) {
  const {title, style, icon, onPress, ...properties} = props;

  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      {...properties}>
      <View style={styles.innerBtn}>
        {icon}
        <Text style={styles.text}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: DEFAULT_BORDER_RADIUS,
    backgroundColor: '#3f6ca6',
    // display: 'f/lex',
    // width: '100%',
  },
  text: {
    color: '#fff',
    paddingVertical: hp(1.75),
    // display: 'flex',
    textAlign: 'center',
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
  },
  innerBtn: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
});

PrimaryButton.propTypes = {
  title: PropTypes.string,
  style: PropTypes.object,
  icon: PropTypes.any,
};
