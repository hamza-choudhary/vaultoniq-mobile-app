import {
  ADDITIONAL_TECH_PAY,
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function AnalysisBarChartInnerInfo({title, hours, rate}) {
  let gradientColor = COLORS.BAR_BLACK_GRADIENT;
  if (title === ADDITIONAL_TECH_PAY) {
    gradientColor = COLORS.BAR_GREEN_GRADIENT;
  }

  return (
    <LinearGradient
      start={{x: 0, y: 0}}
      end={{x: 1, y: 0}}
      colors={gradientColor}
      style={styles.linearGradient}>
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Text
          style={[
            styles.text,
            title === ADDITIONAL_TECH_PAY && styles.whiteText,
          ]}>
          {hours} hrs
        </Text>
        <Text
          style={[
            styles.text,
            title === ADDITIONAL_TECH_PAY && styles.whiteText,
          ]}>
          ${rate}
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontFamily: FONTS.FONT_700,
    fontSize: FONT_SIZE.MEDIUM,
    textAlign: 'center',
    color: COLORS.WHITE,
  },
  text: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    textAlign: 'center',
    color: COLORS.GREY,
  },
  whiteText: {
    color: '#fff',
  },
  linearGradient: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
});

AnalysisBarChartInnerInfo.propTypes = {
  title: PropTypes.string.isRequired,
  hours: PropTypes.number.isRequired,
  rate: PropTypes.number.isRequired,
};
