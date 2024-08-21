import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {findPartStatusColor} from '@helpers';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import ArrowIcon from 'react-native-vector-icons/MaterialIcons';

export function DropdownListItem({part, isLastItem}) {
  const {
    part_name: name,
    id,
    workflow_state: state,
    part_color: partColor,
  } = part;

  let borderLeftColor = findPartStatusColor(state);
  //FIXME: need part color in response of jobs
  return (
    <View
      key={id}
      style={[
        styles.container,
        isLastItem && styles.selectedBorder,
        {borderLeftColor: borderLeftColor},
      ]}>
      <View style={styles.body}>
        <ArrowIcon
          name="keyboard-double-arrow-right"
          size={15}
          color={COLORS.GREY}
        />
        <Text style={[styles.partName]}>
          {name} {`(${partColor})`}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderLeftWidth: 10,
  },
  body: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: COLORS.GREY,
    paddingLeft: 5,
    paddingVertical: 15,
    gap: 5,
  },
  partName: {
    color: COLORS.GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  selectedPartName: {
    color: COLORS.WHITE,
  },
  selected: {
    backgroundColor: COLORS.SELECTED_BLUE,
  },
  selectedBorder: {
    borderBottomStartRadius: DEFAULT_BORDER_RADIUS - 2,
    borderBottomEndRadius: DEFAULT_BORDER_RADIUS - 2,
  },
});

DropdownListItem.propTypes = {
  part: PropTypes.object,
  batchHandler: PropTypes.func,
  isLastItem: PropTypes.bool,
};
