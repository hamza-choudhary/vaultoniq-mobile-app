import {COLORS, DEFAULT_BORDER_RADIUS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import {DropdownListItem} from './DropdownListItem';

export function JobListDropdown({parts = [], setBatchItems}) {
  if (parts?.length === 0) {
    return null;
  }

  return (
    <View style={[styles.card, styles.cardBorder]}>
      {parts?.map((part, idx) => (
        <DropdownListItem
          key={part.id}
          part={part}
          // batchHandler={batchHandler}
          isLastItem={idx === parts?.length - 1}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: COLORS.BLACK,
    width: '97%',
    alignSelf: 'flex-end',
  },
  cardBorder: {
    borderBottomEndRadius: DEFAULT_BORDER_RADIUS,
    borderBottomStartRadius: DEFAULT_BORDER_RADIUS,
    borderRightColor: COLORS.DEFAULT_BORDER,
    borderBottomColor: COLORS.DEFAULT_BORDER,
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },
});

JobListDropdown.propTypes = {
  parts: PropTypes.array,
  setBatchItems: PropTypes.func,
};
