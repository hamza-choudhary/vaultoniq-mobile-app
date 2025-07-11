import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {AddTask} from './components/AddTask';
import {TasksList} from './components/TasksList';

const PARAMS = {work_type: 'self'};

export default function AdditionalJobs() {
  const [showList, setShowList] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 150 : 20}>
        <View style={styles.container}>
          <Text style={styles.h1}>Additional Tasks</Text>
          <TasksList
            showList={showList}
            setShowList={setShowList}
            apiParams={PARAMS}
          />
          <AddTask
            showList={showList}
            setShowList={setShowList}
            apiParams={PARAMS}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  h1: {color: COLORS.WHITE, fontFamily: FONTS.BOLD, fontSize: FONT_SIZE.LARGE},
  safeArea: {backgroundColor: COLORS.BG_BASE, flex: 1},
  keyboardAvoidingView: {flex: 1},
  container: {flex: 1, padding: 10, gap: 10},
});
