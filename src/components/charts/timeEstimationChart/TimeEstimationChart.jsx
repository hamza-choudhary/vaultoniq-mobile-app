import {StyleSheet, View} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {TECH_PAY_EXTRA_TIME_ALLOWED} from '../../../constants/constants';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
} from '../../../utils/ui-constants';
import TechPayBarChartInnerInfo from '../../techpay/TechPayBarChartInnerInfo';

export default function TimeEstimationChart() {
  const DUMMY_FETCH = {
    clocked: {ratePerHour: 35.5, time: 10},
    estimated: {ratePerHour: 50.0, time: 7},
  };

  let clockedBarColor = COLORS.RED;
  if (DUMMY_FETCH.clocked.time < DUMMY_FETCH.estimated.time) {
    clockedBarColor = COLORS.GREEN;
  } else if (
    Math.abs(DUMMY_FETCH.clocked.time - DUMMY_FETCH.estimated.time) <=
    TECH_PAY_EXTRA_TIME_ALLOWED
  ) {
    clockedBarColor = COLORS.YELLOW;
  }

  const barData = [
    {
      value: DUMMY_FETCH.clocked.time,
      frontColor: clockedBarColor,
      data: DUMMY_FETCH.clocked,
    },
    {
      value: DUMMY_FETCH.estimated.time,
      frontColor: COLORS.BLACK,
      data: DUMMY_FETCH.estimated,
    },
  ];

  /**
    Alert!
    These props are correlated:
      maxValue
      noOfSections
      stepValue

    They must follow the relation:
      maxValue = noOfSections * stepValue;
 */

  const maxTime =
    Math.max(DUMMY_FETCH.clocked.time, DUMMY_FETCH.estimated.time) + 1; //+1 is for 1 extra value in maximum value
  const noOfSections = Math.ceil(maxTime);
  const stepValue = 1;
  const maxValue = noOfSections * stepValue;

  return (
    <View style={styles.container}>
      <BarChart
        data={barData}
        maxValue={maxValue}
        noOfSections={noOfSections}
        stepValue={stepValue}
        // backgroundColor='red'
        height={hp(65)}
        width={wp(79)}
        barWidth={wp(36)}
        spacing={10}
        barInnerComponent={TechPayBarChartInnerInfo}
        barBorderRadius={DEFAULT_BORDER_RADIUS}
        yAxisSide={1}
        yAxisTextStyle={styles.yAxisLabelText}
        yAxisLabelSuffix=" hrs"
        rulesType="solid"
        rulesThickness={1}
        rulesColor={COLORS.DEFAULT_BORDER}
        xAxisColor={COLORS.DEFAULT_BORDER}
        xAxisThickness={1}
        yAxisThickness={0}
        yAxisOffset={0}
        // initialSpacing={16} //left margin of bars
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topLabel: {
    backgroundColor: 'orange',
    position: 'absolute',
    top: 5,
  },
  yAxisLabelText: {
    color: COLORS.WHITE,
    width: 45,
    fontSize: FONT_SIZE.BASE,
    fontFamily: FONTS.BASE,
  },
});
