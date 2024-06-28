import {COLORS} from '@constants';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';

export default function Profile() {
  return (
    <SafeAreaView style={styles.container}>
      <Text>Hello form profile</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
  },
});
