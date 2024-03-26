import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {DEFAULT_BORDER_RADIUS} from '../../utils/ui-constants';

import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {COLORS} from '../../utils/ui-constants';

import {
  WORK_COMPLETED,
  WORK_INPROGRESS,
  WORK_STOPPED,
} from '../../constants/constants';

JobListItem.propTypes = {
  item: PropTypes.object,
};

export default function JobListItem({item}) {
  const {id, name, color, workType, status} = item;

  let Icon = <Text>XX</Text>;
  let iconBackground;
  const iconSize = 20;
  if (status === WORK_COMPLETED) {
    // icon = 'check'; //FontAwesome6
    Icon = (
      <FontAwesome6
        name="check"
        size={iconSize}
        color={COLORS.ICON_WORK_COMPLETED}
      />
    );
    iconBackground = COLORS.ICON_BG_WORK_COMPLETED;
  } else if (status === WORK_INPROGRESS) {
    Icon = (
      <Feather
        name="clock"
        size={iconSize}
        color={COLORS.ICON_WORK_INPROGRESS}
      />
    );
    iconBackground = COLORS.ICON_BG_WORK_INPROGRESS;
    // icon = 'clock'; //Feather
  } else if (status === WORK_STOPPED) {
    // icon = 'flag'; //Entypo
    Icon = (
      <Entypo name="flag" size={iconSize} color={COLORS.ICON_WORK_STOPPED} />
    );
    iconBackground = COLORS.ICON_BG_WORK_STOPPED;
  }

  return (
    <TouchableOpacity style={styles.card}>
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
      <View style={[styles.iconContainer, {backgroundColor: iconBackground}]}>
        {Icon}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.JOB_LIST_CARD_BG,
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
  },
  h1: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  text: {
    color: '#ccc',
  },
  iconContainer: {
    backgroundColor: 'red',
    borderRadius: DEFAULT_BORDER_RADIUS,
    padding: 14,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
