import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {ADDITIONAL_TECH_PAY} from '../../constants/constants';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
} from '../../utils/ui-constants';

AnalysisBarChartInnerInfo.propTypes = {
  title: PropTypes.string.isRequired,
  hours: PropTypes.number.isRequired,
  rate: PropTypes.number.isRequired,
};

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
        <Text style={styles.text}>{hours} hrs</Text>
        <Text style={styles.text}>${rate}</Text>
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
    fontFamily: FONTS.BOLD,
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
  linearGradient: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
});
