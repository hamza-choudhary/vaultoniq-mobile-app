import {COLORS, FONT_SIZE} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, TextInput, TouchableOpacity, View} from 'react-native';
import AntIcons from 'react-native-vector-icons/AntDesign';

export function SearchBar({value, onChangeText, containerStyle, ...props}) {
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.inputContainer}>
        <AntIcons name="search1" size={28} color={COLORS.WHITE} />
        <TextInput
          placeholder="Search for vehicles"
          placeholderTextColor={COLORS.GREY}
          value={value}
          onChangeText={onChangeText}
          style={styles.input}
          autoCorrect={false}
          autoCapitalize="none"
          {...props}
        />
        {value.length > 1 && (
          <TouchableOpacity onPress={() => onChangeText('')}>
            <AntIcons name="close" size={28} color={COLORS.WHITE} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {padding: 10},
  inputContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    borderColor: COLORS.GREY,
    borderWidth: 1,
    borderRadius: 50,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  input: {
    flex: 1,
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.WHITE,
    paddingHorizontal: 10,
  },
});

SearchBar.propTypes = {
  value: PropTypes.string,
  onChangeText: PropTypes.func,
  containerStyle: PropTypes.object,
};
