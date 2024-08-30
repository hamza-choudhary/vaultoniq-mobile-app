import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export function LabelPassword({
  label = '',
  value = '',
  isError,
  labelStyle,
  style,
  containerStyle,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const hasError = isError && !value;

  const toggleShowPassword = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, labelStyle, hasError && styles.colorRed]}>
        {label}
      </Text>
      <View
        style={[
          styles.inputContainer,
          containerStyle,
          hasError && styles.borderRed,
        ]}>
        <TextInput
          style={[styles.input, style]}
          value={value}
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={!showPassword}
          {...props}
        />
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={toggleShowPassword}
          style={styles.eyeButton}>
          <Icon
            name={showPassword ? 'eye-off' : 'eye'}
            size={24}
            color={COLORS.LIGHT_GREY}
          />
        </TouchableOpacity>
      </View>
      {hasError && <Text style={styles.error}>{label} is required</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {gap: 6, flex: 1},
  label: {
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    color: COLORS.LIGHT_GREY,
    fontSize: FONT_SIZE.MEDIUM,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: COLORS.GREY,
    borderWidth: 1,
    overflow: 'hidden',
  },
  input: {
    padding: 10,
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    flex: 1,
  },
  eyeButton: {
    padding: 10,
    backgroundColor: COLORS.WHITE,
    alignSelf: 'stretch',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  error: {
    fontFamily: FONTS.BASE,
    color: COLORS.RED,
    fontWeight: '500',
    textTransform: 'lowercase',
  },
  borderRed: {borderColor: COLORS.RED, borderWidth: 1},
  colorRed: {color: COLORS.RED},
});

LabelPassword.propTypes = {
  label: PropTypes.string,
  value: PropTypes.string,
  isError: PropTypes.bool,
  labelStyle: PropTypes.object,
  style: PropTypes.object,
  secureTextEntry: PropTypes.bool,
  containerStyle: PropTypes.object,
};
