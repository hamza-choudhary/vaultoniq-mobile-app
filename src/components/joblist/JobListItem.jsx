import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import {DEFAULT_BORDER_RADIUS} from '../../utils/ui-constants';

JobListItem.propTypes = {
  item: PropTypes.object,
};

export default function JobListItem({item}) {
  const {id, name, color, workType, status} = item;
  //TODO: decide logo on the basis of status
  return (
    <View style={styles.card}>
      <View>
        <View style={styles.cardHeading}>
          <Text style={styles.h1}>{id}</Text>
          <Text style={styles.text}>{workType}</Text>
        </View>
        <Text style={styles.text}>
          {name}
          {` (${color})`}
        </Text>
      </View>
      {/* icon */}
      <View></View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#151719',
    borderRadius: DEFAULT_BORDER_RADIUS,
    marginVertical: 6,
    padding: 15,
  },
  cardHeading: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  h1: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 24,
  },
  text: {
    color: '#ccc',
  },
});
