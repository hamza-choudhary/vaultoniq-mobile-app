import {COLORS, DEFAULT_BORDER_RADIUS} from '@constants';
import PropTypes from 'prop-types';
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export function Button({
  children,
  gradientColor = COLORS.BAR_GREEN_GRADIENT,
  isLoading = false,
  ...props
}) {
  return (
    <TouchableOpacity {...props}>
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 0, y: 1}}
        colors={gradientColor}
        style={styles.gradient}>
        <View style={styles.txtContainer}>
          {children}
          {isLoading && <ActivityIndicator size="small" color={COLORS.WHITE} />}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gradient: {borderRadius: DEFAULT_BORDER_RADIUS},
  txtContainer: {
    paddingVertical: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
});

Button.propTypes = {
  gradientColor: PropTypes.array,
  children: PropTypes.node,
  isLoading: PropTypes.bool,
};
