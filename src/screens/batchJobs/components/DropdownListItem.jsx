import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import ArrowIcon from 'react-native-vector-icons/MaterialIcons';

export function DropdownListItem({part, isLastItem}) {
  const [isSelected, setIsSelected] = useState(false);

  function selectHandler() {
    setIsSelected(prev => !prev);
    // batchHandler(part);
  }

  //FIXME: there is no color option to add in baseline
  const {part_name: name, id} = part;

  //FIXME:
  let borderLeftColor = COLORS.RED;

  return (
    <TouchableOpacity
      key={id}
      style={[
        styles.container,
        isSelected && styles.selected,
        isLastItem && styles.selectedBorder,
        {borderLeftColor: borderLeftColor},
      ]}
      onPress={selectHandler}>
      <View style={styles.body}>
        <ArrowIcon
          name="keyboard-double-arrow-right"
          size={15}
          color={isSelected ? COLORS.WHITE : COLORS.GREY}
        />
        <Text style={[styles.partName, isSelected && styles.selectedPartName]}>
          {name} {'(BLACK 842 Hardcoded)'}
        </Text>
      </View>
    </TouchableOpacity>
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
