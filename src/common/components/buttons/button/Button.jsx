import {COLORS, DEFAULT_BORDER_RADIUS} from '@constants';
import PropTypes from 'prop-types';
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export function Button({
  children,
  gradientColor = COLORS.BAR_GREEN_GRADIENT,
  isLoading = false,
  contentContainerStyle,
  gradientStyle,
  ...props
}) {
  return (
    <TouchableOpacity {...props}>
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 0, y: 1}}
        colors={gradientColor}
        style={[styles.gradient, gradientStyle]}>
        <View style={[styles.txtContainer, contentContainerStyle]}>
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
    paddingVertical: 18,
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
  contentContainerStyle: PropTypes.object,
  gradientStyle: PropTypes.object,
};
