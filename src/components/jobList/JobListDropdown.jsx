import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import {WORK_COMPLETED} from '../../constants/constants';
import {COLORS, DEFAULT_BORDER_RADIUS} from '../../utils/ui-constants';
import DropdownListItem from './DropdownListItem';

JobListDropdown.propTypes = {
  item: PropTypes.object,
  setBatchItems: PropTypes.func,
};

export default function JobListDropdown({item, setBatchItems}) {
  const {id, parts} = item;
  //TODO: ASK: we need to have some sort or part status as well in our data otherwise how can we track which part is completed or in progress or needWork
  // function batchHandler(part) {
  //   //FIXME: ASK: we dont want to enable select if status is already completed
  //   // if (part.status === WORK_COMPLETED) {
  //   //   return;
  //   // }

  //   setBatchItems(prev => {
  //     const existingIndex = prev.findIndex(
  //       pItem => pItem.vehicleId === id && pItem.partId === part.id,
  //     );
  //     if (existingIndex !== -1) {
  //       return prev.filter((_, index) => index !== existingIndex);
  //     }
  //     return [...prev, {vehicleId: id, partId: part.id}];
  //   });
  // }

  return (
    <View style={[styles.card, styles.cardBorder]}>
      {parts.map((part, idx) => (
        <DropdownListItem
          key={part.id}
          part={part}
          // batchHandler={batchHandler}
          isLastItem={idx === parts.length - 1}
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
