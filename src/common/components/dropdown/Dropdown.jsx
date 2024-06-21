import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';
import {StyleSheet} from 'react-native';
import {Dropdown as NativeDropdown} from 'react-native-element-dropdown';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export function Dropdown({
  data,
  value,
  resetDropdownValue,
  setResetDropdownValue,
  changeHandler = () => {},
  ...dropdownProps
}) {
  const [dropdownvalue, setDropdownvalue] = useState('');
  useEffect(() => {
    if (!value) setDropdownvalue('');
    else setDropdownvalue(value);
  }, [value]);
  useEffect(() => {
    if (resetDropdownValue) {
      setDropdownvalue(value);
      setResetDropdownValue(null);
    }
  }, [resetDropdownValue]);
  return (
    <NativeDropdown
      style={styles.dropdown}
      placeholderStyle={[
        styles.placeholderStyle,
        dropdownProps['placeholderStyle'],
      ]}
      containerStyle={styles.dropdownContainer}
      itemContainerStyle={styles.itemsView}
      itemTextStyle={styles.itemsText}
      selectedTextStyle={[
        styles.selectedText,
        dropdownProps['selectedTextStyle'],
      ]}
      activeColor={COLORS.BG_DARK}
      data={data}
      maxHeight={hp(28)} //dropdown height
      labelField="label" //key
      valueField="value" //key
      placeholder="Select item"
      value={dropdownvalue}
      onChange={changeHandler}
      renderRightIcon={visible => (
        <MaterialIcons
          name={`${visible ? 'arrow-drop-up' : 'arrow-drop-down'}`}
          size={hp('2.75%')}
          color={dropdownProps['iconColor'] ?? COLORS.WHITE}
        />
      )}
      {...dropdownProps}
    />
  );
}

const styles = StyleSheet.create({
  dropdown: {
    flex: 1,
    paddingVertical: hp('0.25%'),
    paddingHorizontal: wp(3),
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: COLORS.DEFAULT_BORDER,
    borderWidth: 1,
  },
  dropdownContainer: {
    overflow: 'hidden',
    backgroundColor: COLORS.BG_LIGHT,
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  itemsText: {
    color: COLORS.WHITE,
    fontSize: hp('1.5%'),
  },
  placeholderStyle: {
    color: COLORS.WHITE,
    // fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    fontWeight: 'bold',
  },
  selectedText: {
    color: COLORS.WHITE,
    // fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
});

Dropdown.propTypes = {
  data: PropTypes.array,
  value: PropTypes.string,
  changeHandler: PropTypes.func,
};
