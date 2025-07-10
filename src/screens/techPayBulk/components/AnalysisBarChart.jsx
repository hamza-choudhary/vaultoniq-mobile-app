import {
  ADDITIONAL_TECH_PAY,
  DEFAULT_BORDER_RADIUS,
  ORIGINAL_TECH_PAY,
} from '@constants';
import {toTwoDecimal} from '@utils';
import PropTypes from 'prop-types';
import {Text} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import AnalysisBarChartInnerInfo from './AnalysisBarChartInnerInfo';

export default function AnalysisBarChart({data}) {
  const insets = useSafeAreaInsets();

  if (!data) {
    return <Text>No data is present</Text>;
  }

  const originalHours = toTwoDecimal(data?.original_hours);
  const additionalHours = toTwoDecimal(data?.additional_hours);
  const originalPayout = toTwoDecimal(data?.original_payout);
  const additionalPayout = toTwoDecimal(data?.additional_payout);

  const maxHours = Math.max(originalHours, additionalHours);
  const minValue = maxHours * 0.2;

  const stackOriginalValue = Math.max(1, originalHours, minValue);
  const stackAdditionalValue = Math.max(1, additionalHours, minValue);

  const graphMaxValue = Math.max(stackAdditionalValue + stackOriginalValue, 2);

  /**
    Alert!
    These props are correlated:
      maxValue
      noOfSections
      stepValue

    They must follow the relation:
      maxValue = noOfSections * stepValue;
 */

  return (
    <BarChart
      stackData={[
        {
          stacks: [
            {
              barWidth: wp(31.4),
              value: stackOriginalValue,
              innerBarComponent: () =>
                AnalysisBarChartInnerInfo({
                  hours: originalHours,
                  rate: originalPayout,
                  title: ORIGINAL_TECH_PAY,
                }),
            },
            {
              barWidth: wp(31.4),
              marginBottom: 2,
              value: stackAdditionalValue,
              innerBarComponent: () =>
                AnalysisBarChartInnerInfo({
                  hours: additionalHours,
                  rate: additionalPayout,
                  title: ADDITIONAL_TECH_PAY,
                }),
            },
          ],
        },
      ]}
      maxValue={graphMaxValue}
      yAxisExtraHeight={0}
      height={hp(70) - insets.bottom} //height of the graph
      barBorderRadius={DEFAULT_BORDER_RADIUS}
      hideRules={true}
      hideYAxisText={true}
      xAxisThickness={0}
      yAxisThickness={0}
      yAxisOffset={0}
      yAxisLabelWidth={0}
      initialSpacing={0} //left margin of bars
      disableScroll={true}
      disablePress={true}
      isAnimated={false}
      pointerConfig={null}
      focusBarOnPress={false}
    />
  );
}

AnalysisBarChart.propTypes = {
  data: PropTypes.object.isRequired,
};
