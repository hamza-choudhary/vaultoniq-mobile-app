import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export function PrimaryButton({
  title,
  style,
  icon,
  isLoading = false,
  ...properties
}) {
  return (
    <TouchableOpacity style={[styles.button, style]} {...properties}>
      <View style={styles.innerBtn}>
        {icon}
        <Text style={styles.text}>{title}</Text>
        {isLoading && <ActivityIndicator size="small" color={COLORS.WHITE} />}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: DEFAULT_BORDER_RADIUS,
    backgroundColor: '#3f6ca6',
  },
  text: {
    color: COLORS.WHITE,
    paddingVertical: hp(1.75),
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
  isLoading: PropTypes.bool,
};
