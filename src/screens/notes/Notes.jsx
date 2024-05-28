import {NavigationButtons} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import React, {useState} from 'react';
import {StyleSheet, TextInput, View} from 'react-native';

export default function Notes() {
  const [value, setValue] = useState('');

  return (
    <View style={styles.container}>
      <TextInput
        multiline
        style={styles.input}
        placeholder="Add notes"
        placeholderTextColor={COLORS.DEFAULT_BORDER}
        textAlignVertical="top"
        value={value}
        onChangeText={text => setValue(text)}
      />
      <NavigationButtons />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    padding: '5%',
  },
  input: {
    flex: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderWidth: 1,
    borderRadius: 7,
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    // fontSize: 18,
    padding: 20,
  },
});
