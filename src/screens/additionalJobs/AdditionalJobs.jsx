import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {useState} from 'react';
import {SafeAreaView, StyleSheet, Text} from 'react-native';
import {AddTask} from './components/AddTask';
import {TasksList} from './components/TasksList';

const PARAMS = {work_type: 'self'};

export default function AdditionalJobs() {
  const [showList, setShowList] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  h1: {color: COLORS.WHITE, fontFamily: FONTS.BOLD, fontSize: FONT_SIZE.LARGE},
  container: {
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
    display: 'flex',
    flex: 1,
    paddingVertical: 10,
    gap: 10,
  },
});
