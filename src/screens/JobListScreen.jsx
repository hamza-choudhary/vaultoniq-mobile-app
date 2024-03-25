import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import NavigationButtons from '../components/NavigationButtons';

export default function JobListScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text>hello world</Text>
      <NavigationButtons />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
  },
});
