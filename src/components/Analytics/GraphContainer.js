import {StyleSheet, Text, View} from 'react-native';
import {LineChart} from 'react-native-gifted-charts';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {COLORS, FONT_SIZE} from '../../utils/ui-constants';
import ProgressBar from './ProgressBar';

const GraphContainer = ({label, data, color, value}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={{left: wp(-2.5)}}>
        <LineChart
          isAnimated
          width={wp(42)}
          height={wp(20)}
          color={color}
          areaChart
          yAxisTextStyle={{color: 'lightgray'}}
          data={data}
          hideDataPoints
          startFillColor={color}
          endFillColor={color}
          startOpacity={0.6}
          endOpacity={0.1}
          hideRules
          yAxisColor="lightgray"
          xAxisColor="lightgray"
          hideYAxisText
          adjustToWidth
          initialSpacing={0}
        />
      </View>

      <ProgressBar value={value} gap={wp(0.5)} />
    </View>
  );
};

export default GraphContainer;

const styles = StyleSheet.create({
  container: {
    // backgroundColor: "red",
    gap: 10,
  },
  label: {
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
    fontWeight: 'bold',
  },
});
