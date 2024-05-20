import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {getStatusIconAndColor} from '../../helpers/getStatusIconAndColor';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
} from '../../utils/ui-constants';
import JobListDropdown from './JobListDropdown';

JobBatchingItem.propTypes = {
  item: PropTypes.object,
  setBatchItems: PropTypes.func,
};

export default function JobBatchingItem({item, setBatchItems}) {
  const [isShowDropdown, setIsShowDropdown] = useState(false);
  const {id, name, color, workType, status} = item;
  const {Icon, iconBackground} = getStatusIconAndColor(status);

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
      {/* DropDown */}
      {isShowDropdown && (
        <JobListDropdown item={item} setBatchItems={setBatchItems} />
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
    // elevation: 60,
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
  cardHeading: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  h1: {
    color: 'white',
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.MEDIUM,
  },
  text: {
    color: COLORS.DEFAULT_BORDER,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  iconContainer: {
    backgroundColor: 'red',
    borderRadius: DEFAULT_BORDER_RADIUS,
    padding: hp(1.25),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropDownOpen: {
    borderBottomEndRadius: 0,
    borderBottomWidth: 0,
  },
});
