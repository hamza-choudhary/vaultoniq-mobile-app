import {StyleSheet, TextInput, View} from 'react-native';
import AntIcons from 'react-native-vector-icons/AntDesign';

import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MID_SPACING,
  XSM_SPACING,
} from '../../utils/ui-constants';

const LocationSearchHeader = ({value, setValue}) => {
  return (
    <View style={styles.header}>
      <View style={styles.searchBarContainer}>
        <AntIcons name="search1" size={FONT_SIZE.LARGE} color={COLORS.WHITE} />
        <TextInput
          placeholder="Search for vehicles"
          placeholderTextColor={COLORS.GREY}
          value={value}
          onChangeText={text => setValue(text)}
          style={styles.searchInput}
        />
        {value && (
          <AntIcons
            name="close"
            size={FONT_SIZE.LARGE}
            color={COLORS.WHITE}
            onPress={() => setValue('')}
          />
        )}
      </View>
    </View>
  );
};

export default LocationSearchHeader;

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.BG_DARK,
    paddingVertical: XSM_SPACING,
    paddingHorizontal: MID_SPACING,
  },

  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GREY,
    borderRadius: DEFAULT_BORDER_RADIUS,
    gap: 10,
    paddingHorizontal: XSM_SPACING,
  },

  searchInput: {
    flex: 1,
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
  },
});
