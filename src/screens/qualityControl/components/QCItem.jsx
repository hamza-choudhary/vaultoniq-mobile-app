import {
  COLORS,
  FONT_SIZE,
  FONTS,
  MID_SPACING,
  QUALITY_CONTROL_DROPDOWN,
  XSM_SPACING,
} from '@constants';
import {Dropdown} from 'common/components';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export default function QCItem({item}) {
  const {id, status, content} = item;
  const [dropdownValue, setDropdownValue] = useState(status);
  const changeHandler = ({value}) => {
    setDropdownValue('');
    //TODO: update in backend
  };

  return (
    <View style={styles.container}>
      <Text style={styles.number}>{id}</Text>
      <Text style={styles.text}>{content}</Text>
      <View style={styles.dropdownContainer}>
        <Dropdown
          data={QUALITY_CONTROL_DROPDOWN}
          placeholder="Select"
          value={dropdownValue}
          changeHandler={changeHandler}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: hp(0.4),
  },
  number: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    color: COLORS.WHITE,
  },
  text: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    flex: 1,
  },
  selectedItem: {
    color: COLORS.GREY,
  },
  dropdownContainer: {
    flex: 0.7,
  },
});

QCItem.propTypes = {
  item: PropTypes.object,
};
