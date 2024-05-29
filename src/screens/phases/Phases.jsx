import {AppTitle, ItemSeparator} from '@common/components';
import {COLORS, MID_SPACING} from '@constants/ui';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import TimelineItem from './components/TimelineItem';
const data = [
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
    <View style={styles.container}>
      <View style={styles.header}>
        <AppTitle title={'Vehicle Out'} />
        <AppTitle title={'Tue, Jan 16'} />
      </View>
      <ItemSeparator />

      <View style={styles.itemDivider} />

      <FlatList
        data={data}
        renderItem={({item, index}) => (
          <TimelineItem
            item={item}
            isLast={index === data.length - 1}
            index={index}
          />
        )}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => <View style={{width: 1, height: 10}} />}
      />
      {/* <TimelineItem key={data[0].id} item={data[0]} isLast={false} />
      <TimelineItem key={data[1].id} item={data[1]} isLast={true} /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.BG_BASE,
    padding: MID_SPACING,
    flex: 1,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
