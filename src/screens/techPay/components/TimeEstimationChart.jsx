import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  TECH_PAY_EXTRA_TIME_ALLOWED,
} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import TechPayBarChartInnerInfo from './TechPayBarChartInnerInfo';

export default function TimeEstimationChart({data}) {
  const techPay = {
    clocked: {
      ratePerHour: +data?.current_pay,
      time: +data?.time_spent,
    },
    estimated: {
      ratePerHour: +data?.hourly_pay,
      time: +data?.estimated_time,
      payOut: +data?.estimated_payout,
      color: COLORS.BAR_BLACK_GRADIENT,
    },
  };

  techPay.clocked.color = COLORS.BAR_RED_GRADIENT;
  if (techPay.clocked.time < techPay.estimated.time) {
    techPay.clocked.color = COLORS.BAR_GREEN_GRADIENT;
  } else if (
    Math.abs(techPay.clocked.time - techPay.estimated.time) <=
    TECH_PAY_EXTRA_TIME_ALLOWED
  ) {
    techPay.clocked.color = COLORS.BAR_YELLOW_GRADIENT;
  }

  const noOfSections = 3;
  const maxValue = Math.max(techPay.clocked.time, techPay.estimated.time);
  const roundedMaxValue = Math.ceil(maxValue / 10) * 10;
  const sectionValue = roundedMaxValue / noOfSections;
  const minValue = sectionValue - sectionValue * 0.04;
  console.log(sectionValue);

  const barData = [
    {
      value: Math.max(minValue, techPay.clocked.time),
      data: techPay.clocked,
    },
    {
      value: Math.max(minValue, techPay.estimated.time),
      data: techPay.estimated,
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

  // const maxTime = Math.max(techPay.clocked.time, techPay.estimated.time) + 1; //+1 is for 1 extra value in maximum value
  // const noOfSections = Math.ceil(maxTime);
  // const stepValue = 1;
  // const maxValue = noOfSections * stepValue;

  return (
    <View style={styles.container}>
      <BarChart
        data={barData}
        noOfSections={noOfSections}
        maxValue={roundedMaxValue}
        stepValue={sectionValue}
        height={hp(68)}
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
        rulesColor={COLORS.GREY}
        xAxisColor={COLORS.GREY}
        xAxisThickness={1}
        yAxisThickness={0}
        yAxisOffset={0}
        disableScroll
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

TimeEstimationChart.propTypes = {
  data: PropTypes.object,
};
