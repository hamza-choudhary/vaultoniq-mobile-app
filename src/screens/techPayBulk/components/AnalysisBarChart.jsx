import {
  ADDITIONAL_TECH_PAY,
  DEFAULT_BORDER_RADIUS,
  ORIGINAL_TECH_PAY,
} from '@constants';
import {limitToTwoDecimalPlaces} from '@utils';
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

  const original_hours = limitToTwoDecimalPlaces(data?.original_hours);
  const additional_hours = limitToTwoDecimalPlaces(data?.additional_hours * -1);
  const maxValue = original_hours + additional_hours || 2;

  const original_payout = limitToTwoDecimalPlaces(data?.original_payout);
  const additional_payout = limitToTwoDecimalPlaces(
    data?.additional_payout * -1,
  );

  return (
    <BarChart
      stackData={[
        {
          stacks: [
            {
              barWidth: wp(31.4),
              value: original_hours || 1,
              innerBarComponent: () =>
                AnalysisBarChartInnerInfo({
                  hours: original_hours,
                  rate: original_payout,
                  title: ORIGINAL_TECH_PAY,
                }),
            },
            {
              barWidth: wp(31.4),
              marginBottom: 2,
              value: additional_hours || 1,
              innerBarComponent: () =>
                AnalysisBarChartInnerInfo({
                  hours: additional_hours,
                  rate: additional_payout,
                  title: ADDITIONAL_TECH_PAY,
                }),
            },
          ],
        },
      ]}
      maxValue={maxValue}
      yAxisExtraHeight={0}
      height={hp(69) - insets.bottom}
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
