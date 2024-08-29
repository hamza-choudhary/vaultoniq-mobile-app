import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {getStatusIconAndColor} from '@helpers';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {JobListDropdown} from './JobListDropdown';

export function BatchingItem({
  item,
  isSelected,
  selectTaskHandler,
  screenName,
}) {
  const [isShowDropdown, setIsShowDropdown] = useState(false);
  const {
    ro_number,
    car,
    parts,
    task_id: taskId,
    has_active_session: hasActiveSession,
    exterior_color: exteriorColor,
    severity,
  } = item;

  let title = `RO ${ro_number} ${car?.year} ${car?.brand?.name} ${car?.model}`;

  const borderLeftColor = getStatusIconAndColor(severity).iconBackground;

  function longPressHandler() {
    selectTaskHandler(taskId);
  }

  return (
    <>
      <TouchableOpacity
        style={[
          styles.card,
          styles.cardBorder,
          {borderLeftColor: borderLeftColor},
          isShowDropdown && styles.dropDownOpen,
          hasActiveSession && styles.activeCard,
          isSelected && styles.selectedCard,
        ]}
        onLongPress={longPressHandler}
        onPress={() => setIsShowDropdown(prev => !prev)}>
        <View style={styles.body}>
          <Text
            numberOfLines={isShowDropdown ? undefined : 1}
            ellipsizeMode={isShowDropdown ? undefined : 'tail'}
            style={styles.h1}>
            {title}
          </Text>
          <Text
            numberOfLines={2}
            ellipsizeMode="tail"
            style={[
              styles.text,
              (hasActiveSession || isSelected) && styles.textWite,
            ]}>
            color {exteriorColor}
          </Text>
        </View>
      </TouchableOpacity>
      {/* DropDown */}
      {isShowDropdown && <JobListDropdown parts={parts} />}
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.BG_DARK,
    marginTop: 8,
    padding: 15,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardBorder: {
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderLeftWidth: 12,
    borderTopColor: COLORS.DEFAULT_BORDER,
    borderRightColor: COLORS.DEFAULT_BORDER,
    borderBottomColor: COLORS.DEFAULT_BORDER,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },
  body: {
    flex: 1,
  },
  h1: {
    color: 'white',
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.MEDIUM,
  },
  text: {
    color: COLORS.GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  textWite: {
    color: COLORS.WHITE,
  },
  dropDownOpen: {
    borderBottomEndRadius: 0,
    borderBottomWidth: 0,
  },
  selectedCard: {
    backgroundColor: 'rgba(211, 211, 211, 0.3)',
  },
  activeCard: {
    backgroundColor: COLORS.NAVY_BLUE,
  },
});

BatchingItem.propTypes = {
  item: PropTypes.object,
  isSelected: PropTypes.bool,
  selectTaskHandler: PropTypes.func,
  screenName: PropTypes.string,
};
