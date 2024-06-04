import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {JobListDropdown} from './JobListDropdown';

export function BatchingItem({item, setBatchItems}) {
  const [isShowDropdown, setIsShowDropdown] = useState(false);
  const {ro_number, car, parts} = item;

  let title = `RO ${ro_number} ${car?.year} ${car?.brand?.name} ${car?.model}`;
  title = title.length > 32 ? title.substring(0, 32) + '...' : title;

  //!FIXME: cardBorderLeft color should be change on the basis of some status e.g if all parts are done then green else red or yellow...
  let borderLeftColor = COLORS.YELLOW;

  return (
    <>
      <TouchableOpacity
        style={[
          styles.card,
          styles.cardBorder,
          {borderLeftColor: borderLeftColor},
          isShowDropdown && styles.dropDownOpen,
        ]}
        onPress={() => setIsShowDropdown(prev => !prev)}>
        <View style={styles.body}>
          <Text style={styles.h1}>{title}</Text>
          <Text style={styles.text}>color {'(Hardcoded}'}</Text>
        </View>
      </TouchableOpacity>
      {/* DropDown */}
      {isShowDropdown && (
        <JobListDropdown parts={parts} setBatchItems={setBatchItems} />
      )}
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
    marginRight: 10,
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
  dropDownOpen: {
    borderBottomEndRadius: 0,
    borderBottomWidth: 0,
  },
});

BatchingItem.propTypes = {
  item: PropTypes.object,
  setBatchItems: PropTypes.func,
};
