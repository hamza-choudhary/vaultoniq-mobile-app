import PropTypes from 'prop-types';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {COLORS} from '../../utils/ui-constants';

export default function CarWorkDone({data}) {
  return (
    <View style={styles.container}>
      <View style={styles.topBorder} />
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={({item}) => <WorkDoneItem item={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

function WorkDoneItem({item}) {
  return (
    <View style={styles.work}>
      <Text style={styles.name}>{item.name}</Text>
      {item?.hours && <Text style={styles.hours}>{item.hours} hrs</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  work: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: COLORS.GREY,
    marginHorizontal: 5,
  },
  topBorder: {
    marginHorizontal: 5,
    borderTopWidth: 1,
    borderColor: COLORS.GREY,
  },
  name: {
    color: COLORS.WHITE,
  },
  hours: {
    color: COLORS.GREY,
  },
});

CarWorkDone.propTypes = {
  data: PropTypes.object,
};

WorkDoneItem.propTypes = {
  item: PropTypes.object,
};
