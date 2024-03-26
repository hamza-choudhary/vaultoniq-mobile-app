import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import {DEFAULT_BORDER_RADIUS} from '../../utils/ui-constants';

// import Icon from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/FontAwesome';
import {
  WORK_COMPLETED,
  WORK_IN_PROGRESS,
  WORK_STOPPED,
} from '../../constants/constants';

JobListItem.propTypes = {
  item: PropTypes.object,
};

export default function JobListItem({item}) {
  const {id, name, color, workType, status} = item;

  //FIXME: once icons working Icon component only should be make inside if statments as every icons belong to different family
  let icon;
  let iconBackground;
  if (status === WORK_COMPLETED) {
    icon = 'check'; //FontAwesome6
    iconBackground = '#d7b85a';
  } else if (status === WORK_IN_PROGRESS) {
    icon = 'clock'; //Feather
    iconBackground = '#9f302a';
  } else if (status === WORK_STOPPED) {
    icon = 'flag'; //Entypo
    iconBackground = '#638d50';
  }

  //TODO: decide logo on the basis of status
  return (
    <View style={styles.card}>
      <View style={styles.body}>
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
      <View style={styles.iconContainer}>
        {/* <Icon name={icon} size={30} color="#900" /> */}
        <Text>X</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#151719',
    borderRadius: DEFAULT_BORDER_RADIUS,
    marginVertical: 6,
    padding: 15,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  body: {
    flex: 1,
    marginRight: 10,
  },
  cardHeading: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // backgroundColor: 'yellow',
  },
  h1: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 24,
  },
  text: {
    color: '#ccc',
  },
  iconContainer: {
    backgroundColor: 'red',
    borderRadius: DEFAULT_BORDER_RADIUS,
    paddingVertical: 10,
    paddingHorizontal: 16,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
