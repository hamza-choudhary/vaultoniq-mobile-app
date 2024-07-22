import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {PhaseItem} from './components/PhaseItem';

const DATA = [
  {
    id: '1',
    title: 'Arrived',
    originalDate: 'Fri, Dec 08 at 8:00 am',
    actualDate: 'Fri, Dec 08 at 9:15 am',
    color: 'green',
  },
  {
    id: '2',
    title: 'Started',
    originalDate: 'Fri, Dec 08 at 8:00 am',
    actualDate: 'Fri, Dec 08 at 10:30 am',
    color: 'green',
  },
  {
    id: '3',
    title: 'Start the process',
    actualDate: 'Thu, Dec 28 at 8:00 am',
    color: 'green',
  },
  {
    id: '4',
    title: 'Repair plan',
    actualDate: 'Thu, Dec 28 at 10:30 am',
    color: 'green',
  },
  {
    id: '5',
    title: 'Waiting parts',
    actualDate: 'Thu, Jan 04 at 9:15 am',
    color: 'green',
  },
  {
    id: '6',
    title: 'Supplement hold',
    actualDate: 'Fri, Jan 05 at 1:00 pm',
    color: 'red',
  },
  // {
  //   id: '7',
  //   title: 'Waiting parts',
  //   originalDate: 'Thu, Jan 04 at 9:15 am',
  //   actualDate: 'Actual',
  //   color: 'green',
  // },
  // {
  //   id: '8',
  //   title: 'Supplement hold',
  //   originalDate: 'Fri, Jan 05 at 1:00 pm',
  //   actualDate: 'Actual',
  //   color: 'red',
  // },
  // {
  //   id: '523',
  //   title: 'Waiting parts',
  //   originalDate: 'Thu, Jan 04 at 9:15 am',
  //   actualDate: 'Actual',
  //   color: 'green',
  // },
  // {
  //   id: '63',
  //   title: 'Supplement hold',
  //   originalDate: 'Fri, Jan 05 at 1:00 pm',
  //   actualDate: 'Actual',
  //   color: 'red',
  // },
  // {
  //   id: '732',
  //   title: 'Waiting parts',
  //   originalDate: 'Thu, Jan 04 at 9:15 am',
  //   actualDate: 'Actual',
  //   color: 'green',
  // },
  // {
  //   id: '8qsda',
  //   title: 'Supplement hold',
  //   originalDate: 'Fri, Jan 05 at 1:00 pm',
  //   actualDate: 'Actual',
  //   color: 'red',
  // },
];

export default function Phases() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.h1}>Vehicle Out</Text>
          <Text style={styles.h1}>Tue, Jan 16</Text>
        </View>
        <FlatList
          data={DATA}
          keyExtractor={item => item.id}
          renderItem={({item, index}) => (
            <PhaseItem item={item} isLastItem={DATA.length - 1 === index} />
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: COLORS.BG_BASE},
  container: {flex: 1, padding: 10, paddingTop: 20},
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GREY,
    paddingBottom: 10,
    marginBottom: 25,
  },
  h1: {
    fontFamily: FONTS.FONT_700,
    fontWeight: '700',
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
  },
});
