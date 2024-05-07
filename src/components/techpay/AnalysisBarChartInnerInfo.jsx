import {StyleSheet, Text, View} from 'react-native';

export default function AnalysisBarChartInnerInfo(params) {
  return (
    <View style={styles.container}>
      <Text style={{color: '#fff', textAlign: 'center'}}>{title}</Text>
      <Text style={{color: '#fff', textAlign: 'center'}}>{hours} hrs</Text>
      <Text style={{color: '#fff', textAlign: 'center'}}>${rate}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
});
