import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';

export default function AnalysisBarChart(params) {
  return (
    <BarChart
      stackData={[
        {
          stacks: [
            {
              value: 202.5,
              color: 'black',
              innerBarComponent: () =>
                TechPayBarChartInnerInfo({
                  hours: 52.75,
                  rate: 2901.25,
                  title: 'Original Scheduler',
                }),
            },
            {
              marginBottom: 1,
              value: 43,
              color: 'green',
              innerBarComponent: () =>
                TechPayBarChartInnerInfo({
                  hours: 18,
                  rate: 990,
                  title: 'Scheduler Addional',
                }),
            },
          ],
        },
      ]}
      maxValue={245.5}
      // noOfSections={noOfSections}
      // stepValue={stepValue}
      // backgroundColor='red'
      height={400}
      width={100}
      barWidth={80}
      spacing={10}
      // barInnerComponent={TechPayBarChartInnerInfo}
      barBorderRadius={5}
      // yAxisSide={1}
      // yAxisTextStyle={styles.yAxisLabelText}
      // yAxisLabelSuffix=" hrs"
      // rulesType="none"
      // hideRules={true}
      rulesThickness={1}
      // rulesColor={COLORS.DEFAULT_BORDER}
      // xAxisColor={COLORS.DEFAULT_BORDER}
      xAxisThickness={1}
      yAxisThickness={0}
      yAxisOffset={0}
      // initialSpacing={16} //left margin of bars
    />
  );
}
