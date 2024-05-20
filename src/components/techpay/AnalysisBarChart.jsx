import PropTypes from 'prop-types';
import {Text} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  ADDITIONAL_TECH_PAY,
  ORIGINAL_TECH_PAY,
} from '../../constants/constants';
import {DEFAULT_BORDER_RADIUS} from '../../utils/ui-constants';
import AnalysisBarChartInnerInfo from './AnalysisBarChartInnerInfo';

AnalysisBarChart.propTypes = {
  data: PropTypes.object.isRequired,
};

export default function AnalysisBarChart({data}) {
  const {additional, original} = data;

  if (!additional || !original) {
    return <Text>No data is present</Text>;
  }
  const maxValue = additional.hours + original.hours;

  return (
    <BarChart
      stackData={[
        {
          stacks: [
            {
              barWidth: wp(31.4),
              value: original.hours,
              innerBarComponent: () =>
                AnalysisBarChartInnerInfo({
                  hours: original.hours,
                  rate: original.rate,
                  title: ORIGINAL_TECH_PAY,
                }),
            },
            {
              barWidth: wp(31.4),
              marginBottom: 2,
              value: additional.hours,
              innerBarComponent: () =>
                AnalysisBarChartInnerInfo({
                  hours: additional.hours,
                  rate: additional.rate,
                  title: ADDITIONAL_TECH_PAY,
                }),
            },
          ],
        },
      ]}
      maxValue={maxValue}
      yAxisExtraHeight={0}
      height={hp(63)}
      barBorderRadius={DEFAULT_BORDER_RADIUS}
      hideRules={true}
      hideYAxisText={true}
      xAxisThickness={0}
      yAxisThickness={0}
      yAxisOffset={0}
      yAxisLabelWidth={0}
      initialSpacing={0} //left margin of bars
      disableScroll={true}
    />
  );
}
