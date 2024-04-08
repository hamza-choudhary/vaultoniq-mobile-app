import PropTypes from 'prop-types';
import {Image, StyleSheet, View} from 'react-native';
import {PieChart} from 'react-native-gifted-charts';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {COLORS, FONT_SIZE, FONTS} from '../../../utils/ui-constants';

CarChart.propTypes = {
  activeIndexes: PropTypes.arrayOf(PropTypes.number).isRequired,
};

export default function CarChart({activeIndexes}) {
  const pieData = Array(12)
    .fill()
    .map((_, index) => ({
      value: 1,
      color: activeIndexes.includes(index + 1)
        ? COLORS.CAR_CHART_ACTIVE
        : COLORS.BG_DARK,
      text: `${index + 1}`,
      textSize: 15,
      textColor: COLORS.WHITE,
    }));

  return (
    <PieChart
      showText
      initialAngle={12.84}
      innerRadius={1}
      textColor="black"
      radius={hp(19)}
      // textSize={FONT_SIZE.BASE}
      labelsPosition="outward"
      textBackgroundRadius={26}
      data={pieData}
      strokeColor={COLORS.DEFAULT_BORDER}
      strokeWidth={1}
      font={FONTS.BASE}
      // innerCircleColor={'#232B5D'}
      centerLabelComponent={CenterImage}
      donut={true}
    />
  );
}

function CenterImage() {
  return (
    <View style={styles.imageContainer}>
      <Image
        source={require('../../../assets/car-icon-image.png')}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  image: {
    resizeMode: 'stretch',
    height: hp(24),
    width: wp(24),
  },
});
